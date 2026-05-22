import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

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

  async createTenant(dto: { name: string; slug: string; ownerEmail: string; ownerName: string; plan?: string }) {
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
          plan: (dto.plan as any) || 'FREE',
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
}
