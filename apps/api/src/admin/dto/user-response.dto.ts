import { IsString, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsString()
  id: string;

  @ApiProperty({ example: 'user@example.com' })
  @IsString()
  email: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  name: string;

  @ApiProperty({ example: false })
  @IsBoolean()
  isSuperAdmin: boolean;

  @ApiProperty({ example: '2023-01-01T00:00:00.000Z' })
  @IsString()
  createdAt: string;

  // Optional tenant/member info
  @ApiProperty({ required: false })
  tenantName?: string;

  @ApiProperty({ required: false })
  memberRole?: string;
}