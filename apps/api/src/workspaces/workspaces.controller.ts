import { Controller, Get, Patch, Delete, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { WorkspacesService } from './workspaces.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { TenantId } from '../common/decorators/tenant.decorator';

@ApiTags('Workspaces')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('workspaces')
export class WorkspacesController {
  constructor(private readonly workspacesService: WorkspacesService) {}

  @Get('me')
  getWorkspace(@TenantId() tenantId: string) {
    return this.workspacesService.getWorkspace(tenantId);
  }

  @Patch('me')
  @Roles('OWNER' as any)
  updateWorkspace(@TenantId() tenantId: string, @Body() dto: any) {
    return this.workspacesService.updateWorkspace(tenantId, dto);
  }

  @Delete('me')
  @Roles('OWNER' as any)
  deleteWorkspace(@TenantId() tenantId: string) {
    return this.workspacesService.deleteWorkspace(tenantId);
  }

  @Get('me/members')
  getMembers(@TenantId() tenantId: string) {
    return this.workspacesService.getMembers(tenantId);
  }

  @Post('me/members/invite')
  @Roles('ADMIN' as any)
  inviteMember(@TenantId() tenantId: string, @Body() dto: any) {
    return this.workspacesService.inviteMember(tenantId, dto);
  }

  @Patch('me/members/:memberId')
  @Roles('ADMIN' as any)
  updateMemberRole(
    @TenantId() tenantId: string,
    @Param('memberId') memberId: string,
    @Body('role') role: any,
  ) {
    return this.workspacesService.updateMemberRole(tenantId, memberId, role);
  }

  @Delete('me/members/:memberId')
  @Roles('ADMIN' as any)
  removeMember(@TenantId() tenantId: string, @Param('memberId') memberId: string) {
    return this.workspacesService.removeMember(tenantId, memberId);
  }
}
