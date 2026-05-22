import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ListsService {
  constructor(private prisma: PrismaService) {}

  async findAll(tenantId: string) {
    return this.prisma.contactList.findMany({
      where: { tenantId },
      include: { _count: { select: { contacts: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const list = await this.prisma.contactList.findFirst({
      where: { id, tenantId },
      include: { _count: { select: { contacts: true } } },
    });
    if (!list) throw new NotFoundException('Contact list not found');
    return list;
  }

  async create(tenantId: string, dto: { name: string; description?: string }) {
    return this.prisma.contactList.create({
      data: { ...dto, tenantId },
    });
  }

  async update(tenantId: string, id: string, dto: { name?: string; description?: string }) {
    await this.findOne(tenantId, id);
    return this.prisma.contactList.update({
      where: { id },
      data: dto,
    });
  }

  async remove(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    return this.prisma.contactList.delete({ where: { id } });
  }

  async getContacts(tenantId: string, id: string, page = 1, limit = 20) {
    await this.findOne(tenantId, id);
    const [data, total] = await Promise.all([
      this.prisma.contact.findMany({
        where: { listId: id, tenantId },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.contact.count({ where: { listId: id, tenantId } }),
    ]);
    return { data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }
}
