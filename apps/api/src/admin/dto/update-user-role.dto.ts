import { IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserRoleDto {
  @ApiProperty({ example: true, description: 'Whether the user is a super admin' })
  @IsBoolean()
  isSuperAdmin: boolean;
}