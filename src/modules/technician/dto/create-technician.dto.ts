// src/technicians/dto/create-technician.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class CreateTechnicianDto {
  @ApiProperty({
    example: 'Carlos Técnico',
    description: 'Nombre completo del técnico',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(100)
  name: string;

  @ApiProperty({
    example: 'Hardware y Redes',
    description: 'Especialidad del técnico',
  })
  @IsString()
  @IsNotEmpty({ message: 'La especialidad es obligatoria' })
  @MaxLength(100)
  specialty: string;

  @ApiProperty({
    example: true,
    description: 'Disponibilidad del técnico',
    required: false,
    default: true,
  })
  @IsBoolean()
  @IsOptional()
  availability?: boolean;

  @ApiProperty({
    example: 'uuid-del-usuario',
    description: 'ID del usuario asociado (debe tener rol TECHNICIAN)',
  })
  @IsUUID('4', { message: 'El userId debe ser un UUID válido' })
  @IsNotEmpty({ message: 'El userId es obligatorio' })
  userId: string;
}