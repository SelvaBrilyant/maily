import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { TemplatesService } from './templates.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('Templates')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('templates')
export class TemplatesController {
  constructor(private readonly templatesService: TemplatesService) {}

  @Get()
  findAll(@TenantId() tenantId: string) {
    return this.templatesService.findAll(tenantId);
  }

  @Get(':id')
  findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.templatesService.findOne(tenantId, id);
  }

  @Post()
  @Roles('EDITOR' as any)
  create(@TenantId() tenantId: string, @Body() dto: any) {
    return this.templatesService.create(tenantId, dto);
  }

  @Patch(':id')
  @Roles('EDITOR' as any)
  update(@TenantId() tenantId: string, @Param('id') id: string, @Body() dto: any) {
    return this.templatesService.update(tenantId, id, dto);
  }

  @Delete(':id')
  @Roles('EDITOR' as any)
  remove(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.templatesService.remove(tenantId, id);
  }

  @Post(':id/preview')
  preview(@TenantId() tenantId: string, @Param('id') id: string, @Body() body: { variables: Record<string, string> }) {
    return this.templatesService.preview(tenantId, id, body.variables);
  }
}
