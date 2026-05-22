import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import Handlebars from 'handlebars';

@Injectable()
export class TemplatesService {
  constructor(private prisma: PrismaService) {}

  async findAll(tenantId: string) {
    return this.prisma.template.findMany({
      where: { tenantId },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async findOne(tenantId: string, id: string) {
    const template = await this.prisma.template.findFirst({
      where: { id, tenantId },
    });
    if (!template) throw new NotFoundException('Template not found');
    return template;
  }

  async create(tenantId: string, dto: { name: string; htmlContent: string; jsonBlocks?: any }) {
    return this.prisma.template.create({
      data: {
        name: dto.name,
        htmlContent: dto.htmlContent,
        jsonBlocks: dto.jsonBlocks || {},
        tenantId,
      },
    });
  }

  async update(tenantId: string, id: string, dto: { name?: string; htmlContent?: string; jsonBlocks?: any }) {
    await this.findOne(tenantId, id);
    return this.prisma.template.update({ where: { id }, data: dto });
  }

  async remove(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    return this.prisma.template.delete({ where: { id } });
  }

  async preview(tenantId: string, id: string, variables: Record<string, string>) {
    const template = await this.findOne(tenantId, id);
    try {
      const compiled = Handlebars.compile(template.htmlContent);
      return { html: compiled(variables) };
    } catch {
      return { html: template.htmlContent };
    }
  }
}
