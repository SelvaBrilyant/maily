import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ApiKeysService } from './api-keys.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('API Keys')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('api-keys')
export class ApiKeysController {
  constructor(private readonly apiKeysService: ApiKeysService) {}

  @Get()
  @Roles('ADMIN' as any)
  findAll(@TenantId() tenantId: string) {
    return this.apiKeysService.findAll(tenantId);
  }

  @Post()
  @Roles('ADMIN' as any)
  create(@TenantId() tenantId: string, @Body() dto: { name: string; expiresAt?: string }) {
    return this.apiKeysService.create(tenantId, dto);
  }

  @Delete(':id')
  @Roles('ADMIN' as any)
  revoke(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.apiKeysService.revoke(tenantId, id);
  }
}
