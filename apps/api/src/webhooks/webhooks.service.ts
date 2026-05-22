import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { randomBytes } from 'crypto';

@Injectable()
export class WebhooksService {
  constructor(private prisma: PrismaService) {}

  async findAll(tenantId: string) {
    return this.prisma.webhook.findMany({
      where: { tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(tenantId: string, dto: { url: string; events: string[] }) {
    const secret = randomBytes(32).toString('hex');
    return this.prisma.webhook.create({
      data: { tenantId, url: dto.url, events: dto.events, secret },
    });
  }

  async remove(tenantId: string, id: string) {
    const webhook = await this.prisma.webhook.findFirst({ where: { id, tenantId } });
    if (!webhook) throw new NotFoundException('Webhook not found');
    return this.prisma.webhook.delete({ where: { id } });
  }
}
