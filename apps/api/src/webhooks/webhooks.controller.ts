import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { WebhooksService } from './webhooks.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('Webhooks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Get()
  findAll(@TenantId() tenantId: string) {
    return this.webhooksService.findAll(tenantId);
  }

  @Post()
  @Roles('ADMIN' as any)
  create(@TenantId() tenantId: string, @Body() dto: { url: string; events: string[] }) {
    return this.webhooksService.create(tenantId, dto);
  }

  @Delete(':id')
  @Roles('ADMIN' as any)
  remove(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.webhooksService.remove(tenantId, id);
  }
}
