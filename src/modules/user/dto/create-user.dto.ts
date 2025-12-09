// src/dto/create-user.dto.ts

import {
  IsString,
  IsEmail,
  MinLength,
  IsEnum,
  IsOptional,
} from 'class-validator';
// Asegúrate de que esta ruta a la entidad User sea correcta
import { UserRole } from '../entities/user.entity';

export class CreateUserDto {
  @IsString({
    message: 'El nombre es requerido y debe ser una cadena de texto.',
  })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres.' })
  name: string;

  @IsEmail({}, { message: 'Formato de correo electrónico inválido.' })
  email: string;

  @IsString({ message: 'La contraseña es requerida.' })
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres.' })
  password: string;

  // El rol es opcional al crear, y se puede asignar un valor por defecto en la entidad
  @IsOptional()
  @IsEnum(UserRole, { message: 'El rol especificado no es válido.' })
  role?: UserRole;
}
