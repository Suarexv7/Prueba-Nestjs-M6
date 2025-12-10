// src/clients/dto/create-client.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class CreateClientDto {
  @ApiProperty({
    example: 'Juan Pérez',
    description: 'Nombre completo del cliente',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(100)
  name: string;

  @ApiProperty({
    example: 'Empresa ABC S.A.S.',
    description: 'Nombre de la empresa del cliente',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  company?: string;

  @ApiProperty({
    example: 'contacto@empresa.com',
    description: 'Email de contacto del cliente',
  })
  @IsEmail({}, { message: 'Debe ser un email válido' })
  @IsNotEmpty({ message: 'El email de contacto es obligatorio' })
  contactEmail: string;

  @ApiProperty({
    example: '3001234567',
    description: 'Teléfono de contacto',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  phone?: string;

  @ApiProperty({
    example: 'uuid-del-usuario',
    description: 'ID del usuario asociado (debe tener rol CLIENT)',
  })
  @IsUUID('4', { message: 'El userId debe ser un UUID válido' })
  @IsNotEmpty({ message: 'El userId es obligatorio' })
  userId: string;
}