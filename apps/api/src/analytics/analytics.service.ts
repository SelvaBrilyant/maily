import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getOverview(tenantId: string) {
    const [totalCampaigns, totalContacts, metrics] = await Promise.all([
      this.prisma.campaign.count({ where: { tenantId } }),
      this.prisma.contact.count({ where: { tenantId } }),
      this.prisma.campaignMetric.findMany({
        where: { campaign: { tenantId } },
      }),
    ]);

    const totals = metrics.reduce(
      (acc, m) => ({
        totalSent: acc.totalSent + m.totalSent,
        totalDelivered: acc.totalDelivered + m.delivered,
        totalOpened: acc.totalOpened + m.opened,
        totalClicked: acc.totalClicked + m.clicked,
        totalBounced: acc.totalBounced + m.bounced,
        totalUnsubscribed: acc.totalUnsubscribed + m.unsubscribed,
      }),
      { totalSent: 0, totalDelivered: 0, totalOpened: 0, totalClicked: 0, totalBounced: 0, totalUnsubscribed: 0 },
    );

    return {
      totalCampaigns,
      totalContacts,
      ...totals,
      avgOpenRate: totals.totalSent > 0 ? (totals.totalOpened / totals.totalSent) * 100 : 0,
      avgClickRate: totals.totalSent > 0 ? (totals.totalClicked / totals.totalSent) * 100 : 0,
    };
  }

  async getCampaignComparison(tenantId: string) {
    return this.prisma.campaign.findMany({
      where: { tenantId, status: { in: ['SENT', 'SENDING'] } },
      include: { metrics: true },
      orderBy: { sentAt: 'desc' },
      take: 10,
    });
  }

  async getCampaignDetails(tenantId: string, campaignId: string) {
    const campaign = await this.prisma.campaign.findFirst({
      where: { id: campaignId, tenantId },
      include: {
        metrics: true,
        list: { include: { _count: { select: { contacts: true } } } },
      },
    });

    const eventBreakdown = await this.prisma.emailEvent.groupBy({
      by: ['type'],
      where: { campaignId },
      _count: true,
    });

    return { campaign, eventBreakdown };
  }
}
