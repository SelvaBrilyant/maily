import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { PlanType } from '@mailwave/shared';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    const [totalTenants, totalUsers, activeCampaigns, totalEvents] = await Promise.all([
      this.prisma.tenant.count(),
      this.prisma.user.count(),
      this.prisma.campaign.count({ where: { status: 'SENDING' } }),
      this.prisma.emailEvent.count(),
    ]);

    return {
      totalTenants,
      totalUsers,
      activeCampaigns,
      totalEvents,
    };
  }

  async getAllTenants() {
    return this.prisma.tenant.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { members: true, campaigns: true, contacts: true },
        },
      },
    });
  }

  async createTenant(dto: CreateTenantDto) {
    // Upsert owner user
    const temporaryPassword = await bcrypt.hash(Math.random().toString(36).slice(-8), 12);

    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.upsert({
        where: { email: dto.ownerEmail },
        update: {},
        create: {
          email: dto.ownerEmail,
          name: dto.ownerName,
          password: temporaryPassword,
        },
      });

      const tenant = await tx.tenant.create({
        data: {
          name: dto.name,
          slug: dto.slug,
          plan: (dto.plan as PlanType) ?? PlanType.FREE,
        },
      });

      await tx.member.create({
        data: {
          tenantId: tenant.id,
          userId: user.id,
          role: 'OWNER',
        },
      });

      return tenant;
    });
  }

  async deleteTenant(id: string) {
    const tenant = await this.prisma.tenant.findUnique({ where: { id } });
    if (!tenant) throw new NotFoundException('Tenant not found');

    return this.prisma.tenant.delete({ where: { id } });
  }

  async getAllUsers() {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        name: true,
        isSuperAdmin: true,
        createdAt: true,
        members: {
          select: {
            tenant: {
              select: {
                name: true,
              },
            },
            role: true,
          },
          take: 1,
        },
      },
    });

    // Flatten nested members data into tenantName/memberRole
    return users.map(({ members, ...user }) => ({
      ...user,
      tenantName: members[0]?.tenant?.name ?? null,
      memberRole: members[0]?.role ?? null,
    }));
  }

  async updateUserRole(currentUserId: string, userId: string, isSuperAdmin: boolean) {
    // Prevent super admins from modifying their own role
    if (currentUserId === userId) {
      throw new BadRequestException('You cannot modify your own super admin status');
    }

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Prevent demoting the last super admin
    if (user.isSuperAdmin && !isSuperAdmin) {
      const superAdminCount = await this.prisma.user.count({ where: { isSuperAdmin: true } });
      if (superAdminCount <= 1) {
        throw new ForbiddenException('Cannot demote the last super admin');
      }
    }

    return this.prisma.user.update({
      where: { id: userId },
      data: { isSuperAdmin },
    });
  }

  async deleteUser(currentUserId: string, userId: string) {
    // Prevent super admins from deleting themselves
    if (currentUserId === userId) {
      throw new BadRequestException('You cannot delete your own account');
    }

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Prevent deleting the last super admin
    if (user.isSuperAdmin) {
      const superAdminCount = await this.prisma.user.count({ where: { isSuperAdmin: true } });
      if (superAdminCount <= 1) {
        throw new ForbiddenException('Cannot delete the last super admin');
      }
    }

    // Delete user (cascade will delete related members)
    return this.prisma.user.delete({ where: { id: userId } });
  }
}
