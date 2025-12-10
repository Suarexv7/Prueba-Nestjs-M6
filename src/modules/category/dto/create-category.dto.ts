// src/categories/dto/create-category.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({
    example: 'Incidente de Hardware',
    description: 'Nombre de la categoría',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  name: string;

  @ApiProperty({
    example: 'Problemas relacionados con hardware y equipos físicos',
    description: 'Descripción de la categoría',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;
}