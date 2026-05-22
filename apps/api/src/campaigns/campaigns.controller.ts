import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { CampaignsService } from './campaigns.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';
import {
  CreateCampaignDto,
  UpdateCampaignDto,
  ScheduleCampaignDto,
  CampaignQueryDto,
} from './dto';

@ApiTags('Campaigns')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('campaigns')
export class CampaignsController {
  constructor(private readonly campaignsService: CampaignsService) {}

  @Get()
  @Roles('VIEWER' as any)
  findAll(@TenantId() tenantId: string, @Query() query: CampaignQueryDto) {
    return this.campaignsService.findAll(tenantId, query);
  }

  @Get(':id')
  @Roles('VIEWER' as any)
  findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.campaignsService.findOne(tenantId, id);
  }

  @Post()
  @Roles('EDITOR' as any)
  create(@TenantId() tenantId: string, @Body() dto: CreateCampaignDto) {
    return this.campaignsService.create(tenantId, dto);
  }

  @Patch(':id')
  @Roles('EDITOR' as any)
  update(
    @TenantId() tenantId: string,
    @Param('id') id: string,
    @Body() dto: UpdateCampaignDto,
  ) {
    return this.campaignsService.update(tenantId, id, dto);
  }

  @Delete(':id')
  @Roles('EDITOR' as any)
  remove(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.campaignsService.remove(tenantId, id);
  }

  @Post(':id/schedule')
  @Roles('EDITOR' as any)
  schedule(
    @TenantId() tenantId: string,
    @Param('id') id: string,
    @Body() dto: ScheduleCampaignDto,
  ) {
    return this.campaignsService.schedule(tenantId, id, dto);
  }

  @Post(':id/send-now')
  @Roles('EDITOR' as any)
  sendNow(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.campaignsService.sendNow(tenantId, id);
  }

  @Post(':id/pause')
  @Roles('EDITOR' as any)
  pause(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.campaignsService.pause(tenantId, id);
  }

  @Post(':id/duplicate')
  @Roles('EDITOR' as any)
  duplicate(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.campaignsService.duplicate(tenantId, id);
  }

  @Get(':id/metrics')
  @Roles('VIEWER' as any)
  getMetrics(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.campaignsService.getMetrics(tenantId, id);
  }

  @Get(':id/events')
  @Roles('VIEWER' as any)
  getEvents(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.campaignsService.getEvents(tenantId, id);
  }
}
