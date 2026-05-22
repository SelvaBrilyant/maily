import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ContactStatus } from '@prisma/client';

@Injectable()
export class ContactsService {
  constructor(private prisma: PrismaService) {}

  async create(tenantId: string, dto: {
    listId: string;
    email: string;
    firstName?: string;
    lastName?: string;
    metadata?: any;
  }) {
    const existing = await this.prisma.contact.findUnique({
      where: { tenantId_email: { tenantId, email: dto.email } },
    });
    if (existing) throw new ConflictException('Contact with this email already exists');

    return this.prisma.contact.create({
      data: {
        ...dto,
        tenantId,
        status: ContactStatus.SUBSCRIBED,
        consentAt: new Date(),
      },
    });
  }

  async findOne(tenantId: string, id: string) {
    const contact = await this.prisma.contact.findFirst({
      where: { id, tenantId },
      include: {
        list: { select: { id: true, name: true } },
        events: { orderBy: { occurredAt: 'desc' }, take: 20 },
      },
    });
    if (!contact) throw new NotFoundException('Contact not found');
    return contact;
  }

  async update(tenantId: string, id: string, dto: {
    firstName?: string;
    lastName?: string;
    metadata?: any;
    status?: ContactStatus;
  }) {
    await this.findOne(tenantId, id);
    return this.prisma.contact.update({ where: { id }, data: dto });
  }

  async remove(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    return this.prisma.contact.delete({ where: { id } });
  }

  async unsubscribe(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    return this.prisma.contact.update({
      where: { id },
      data: { status: ContactStatus.UNSUBSCRIBED },
    });
  }

  async importCsv(tenantId: string, listId: string, contacts: Array<{
    email: string;
    firstName?: string;
    lastName?: string;
  }>) {
    const results = { imported: 0, skipped: 0, errors: [] as string[] };

    for (const contact of contacts) {
      try {
        await this.prisma.contact.upsert({
          where: { tenantId_email: { tenantId, email: contact.email } },
          create: {
            ...contact,
            tenantId,
            listId,
            status: ContactStatus.SUBSCRIBED,
            consentAt: new Date(),
          },
          update: { firstName: contact.firstName, lastName: contact.lastName },
        });
        results.imported++;
      } catch (error) {
        results.skipped++;
        results.errors.push(`Failed to import ${contact.email}`);
      }
    }

    return results;
  }
}
