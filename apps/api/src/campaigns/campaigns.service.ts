import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CampaignStatus } from '@prisma/client';
import {
  CreateCampaignDto,
  UpdateCampaignDto,
  ScheduleCampaignDto,
  CampaignQueryDto,
} from './dto';

@Injectable()
export class CampaignsService {
  constructor(private prisma: PrismaService) {}

  async findAll(tenantId: string, query: CampaignQueryDto) {
    const {
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      search,
      status,
      type,
    } = query;

    const where: any = { tenantId };
    if (status) where.status = status;
    if (type) where.type = type;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { subject: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.campaign.findMany({
        where,
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          template: { select: { id: true, name: true } },
          list: { select: { id: true, name: true } },
          metrics: true,
        },
      }),
      this.prisma.campaign.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(tenantId: string, id: string) {
    const campaign = await this.prisma.campaign.findFirst({
      where: { id, tenantId },
      include: {
        template: true,
        list: { include: { _count: { select: { contacts: true } } } },
        metrics: true,
      },
    });

    if (!campaign) throw new NotFoundException('Campaign not found');
    return campaign;
  }

  async create(tenantId: string, dto: CreateCampaignDto) {
    // Verify template and list belong to tenant
    const [template, list] = await Promise.all([
      this.prisma.template.findFirst({
        where: { id: dto.templateId, tenantId },
      }),
      this.prisma.contactList.findFirst({
        where: { id: dto.listId, tenantId },
      }),
    ]);

    if (!template) throw new NotFoundException('Template not found');
    if (!list) throw new NotFoundException('Contact list not found');

    const campaign = await this.prisma.campaign.create({
      data: { ...dto, tenantId },
      include: { template: true, list: true },
    });

    // Create initial metrics record
    await this.prisma.campaignMetric.create({
      data: { campaignId: campaign.id },
    });

    return campaign;
  }

  async update(tenantId: string, id: string, dto: UpdateCampaignDto) {
    const campaign = await this.findOne(tenantId, id);

    if (campaign.status !== 'DRAFT') {
      throw new BadRequestException('Can only edit DRAFT campaigns');
    }

    return this.prisma.campaign.update({
      where: { id },
      data: dto,
      include: { template: true, list: true },
    });
  }

  async remove(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    return this.prisma.campaign.delete({ where: { id } });
  }

  async schedule(tenantId: string, id: string, dto: ScheduleCampaignDto) {
    const campaign = await this.findOne(tenantId, id);

    if (campaign.status !== 'DRAFT') {
      throw new BadRequestException('Can only schedule DRAFT campaigns');
    }

    return this.prisma.campaign.update({
      where: { id },
      data: {
        status: CampaignStatus.SCHEDULED,
        scheduledAt: new Date(dto.scheduledAt),
      },
    });
  }

  async sendNow(tenantId: string, id: string) {
    const campaign = await this.findOne(tenantId, id);

    if (!['DRAFT', 'SCHEDULED'].includes(campaign.status)) {
      throw new BadRequestException(
        'Can only send DRAFT or SCHEDULED campaigns',
      );
    }

    // In a real implementation, this would enqueue a Bull job
    return this.prisma.campaign.update({
      where: { id },
      data: {
        status: CampaignStatus.SENDING,
        sentAt: new Date(),
      },
    });
  }

  async pause(tenantId: string, id: string) {
    const campaign = await this.findOne(tenantId, id);

    if (campaign.status !== 'SENDING') {
      throw new BadRequestException('Can only pause SENDING campaigns');
    }

    return this.prisma.campaign.update({
      where: { id },
      data: { status: CampaignStatus.PAUSED },
    });
  }

  async duplicate(tenantId: string, id: string) {
    const campaign = await this.findOne(tenantId, id);

    const { id: _, createdAt, updatedAt, sentAt, scheduledAt, metrics, template, list, ...rest } = campaign as any;

    return this.prisma.campaign.create({
      data: {
        ...rest,
        name: `${campaign.name} (Copy)`,
        status: CampaignStatus.DRAFT,
        tenantId,
      },
    });
  }

  async getMetrics(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    return this.prisma.campaignMetric.findUnique({
      where: { campaignId: id },
    });
  }

  async getEvents(tenantId: string, id: string) {
    await this.findOne(tenantId, id);
    return this.prisma.emailEvent.findMany({
      where: { campaignId: id },
      orderBy: { occurredAt: 'desc' },
      take: 100,
      include: {
        contact: { select: { id: true, email: true, firstName: true, lastName: true } },
      },
    });
  }
}
