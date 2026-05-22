import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ListsService } from './lists.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('Contact Lists')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('lists')
export class ListsController {
  constructor(private readonly listsService: ListsService) {}

  @Get()
  findAll(@TenantId() tenantId: string) {
    return this.listsService.findAll(tenantId);
  }

  @Get(':id')
  findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.listsService.findOne(tenantId, id);
  }

  @Post()
  @Roles('EDITOR' as any)
  create(@TenantId() tenantId: string, @Body() dto: { name: string; description?: string }) {
    return this.listsService.create(tenantId, dto);
  }

  @Patch(':id')
  @Roles('EDITOR' as any)
  update(@TenantId() tenantId: string, @Param('id') id: string, @Body() dto: { name?: string; description?: string }) {
    return this.listsService.update(tenantId, id, dto);
  }

  @Delete(':id')
  @Roles('EDITOR' as any)
  remove(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.listsService.remove(tenantId, id);
  }

  @Get(':id/contacts')
  getContacts(
    @TenantId() tenantId: string,
    @Param('id') id: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.listsService.getContacts(tenantId, id, page, limit);
  }
}
