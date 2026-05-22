import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ContactsService } from './contacts.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('Contacts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('contacts')
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  @Post()
  @Roles('EDITOR' as any)
  create(@TenantId() tenantId: string, @Body() dto: any) {
    return this.contactsService.create(tenantId, dto);
  }

  @Get(':id')
  findOne(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.contactsService.findOne(tenantId, id);
  }

  @Patch(':id')
  @Roles('EDITOR' as any)
  update(@TenantId() tenantId: string, @Param('id') id: string, @Body() dto: any) {
    return this.contactsService.update(tenantId, id, dto);
  }

  @Delete(':id')
  @Roles('EDITOR' as any)
  remove(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.contactsService.remove(tenantId, id);
  }

  @Post(':id/unsubscribe')
  @Roles('EDITOR' as any)
  unsubscribe(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.contactsService.unsubscribe(tenantId, id);
  }

  @Post('import')
  @Roles('EDITOR' as any)
  importCsv(@TenantId() tenantId: string, @Body() dto: { listId: string; contacts: any[] }) {
    return this.contactsService.importCsv(tenantId, dto.listId, dto.contacts);
  }
}
