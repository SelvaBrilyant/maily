import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('Analytics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('overview')
  getOverview(@TenantId() tenantId: string) {
    return this.analyticsService.getOverview(tenantId);
  }

  @Get('campaigns')
  getCampaignComparison(@TenantId() tenantId: string) {
    return this.analyticsService.getCampaignComparison(tenantId);
  }

  @Get('campaigns/:id')
  getCampaignDetails(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.analyticsService.getCampaignDetails(tenantId, id);
  }
}
