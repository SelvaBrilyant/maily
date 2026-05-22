import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MemberRole } from '@prisma/client';

@Injectable()
export class WorkspacesService {
  constructor(private prisma: PrismaService) {}

  async getWorkspace(tenantId: string) {
    const tenant = await this.prisma.tenant.findUnique({
      where: { id: tenantId },
      include: { _count: { select: { members: true, campaigns: true, contacts: true } } },
    });
    if (!tenant) throw new NotFoundException('Workspace not found');
    return tenant;
  }

  async updateWorkspace(tenantId: string, dto: { name?: string; smtpConfig?: any }) {
    return this.prisma.tenant.update({ where: { id: tenantId }, data: dto });
  }

  async deleteWorkspace(tenantId: string) {
    return this.prisma.tenant.delete({ where: { id: tenantId } });
  }

  async getMembers(tenantId: string) {
    return this.prisma.member.findMany({
      where: { tenantId },
      include: { user: { select: { id: true, email: true, name: true } } },
      orderBy: { createdAt: 'asc' },
    });
  }

  async inviteMember(tenantId: string, dto: { email: string; role: MemberRole }) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new NotFoundException('User not found. They need to register first.');

    const existing = await this.prisma.member.findUnique({
      where: { tenantId_userId: { tenantId, userId: user.id } },
    });
    if (existing) throw new ForbiddenException('User is already a member');

    return this.prisma.member.create({
      data: { tenantId, userId: user.id, role: dto.role },
      include: { user: { select: { id: true, email: true, name: true } } },
    });
  }

  async updateMemberRole(tenantId: string, memberId: string, role: MemberRole) {
    const member = await this.prisma.member.findFirst({ where: { id: memberId, tenantId } });
    if (!member) throw new NotFoundException('Member not found');

    return this.prisma.member.update({
      where: { id: memberId },
      data: { role },
      include: { user: { select: { id: true, email: true, name: true } } },
    });
  }

  async removeMember(tenantId: string, memberId: string) {
    const member = await this.prisma.member.findFirst({ where: { id: memberId, tenantId } });
    if (!member) throw new NotFoundException('Member not found');
    if (member.role === 'OWNER') throw new ForbiddenException('Cannot remove workspace owner');

    return this.prisma.member.delete({ where: { id: memberId } });
  }
}
