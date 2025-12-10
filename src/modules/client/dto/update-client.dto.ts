// src/clients/dto/update-client.dto.ts
import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateClientDto } from './create-client.dto';
import { IsBoolean, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateClientDto extends PartialType(
  OmitType(CreateClientDto, ['userId'] as const),
) {
  @ApiPropertyOptional({
    example: true,
    description: 'Estado activo del cliente',
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}