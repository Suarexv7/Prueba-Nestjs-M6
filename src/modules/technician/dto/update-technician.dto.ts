// src/technicians/dto/update-technician.dto.ts
import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateTechnicianDto } from './create-technician.dto';
import { IsBoolean, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateTechnicianDto extends PartialType(
  OmitType(CreateTechnicianDto, ['userId'] as const),
) {
  @ApiPropertyOptional({
    example: true,
    description: 'Estado activo del técnico',
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}