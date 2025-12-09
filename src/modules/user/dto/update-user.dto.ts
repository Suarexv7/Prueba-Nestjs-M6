// src/dto/update-user.dto.ts

import { PartialType } from '@nestjs/mapped-types';
import { IsOptional, IsBoolean } from 'class-validator';
import { CreateUserDto } from './create-user.dto';

// PartialType toma todas las propiedades de CreateUserDto y las hace opcionales (Partial)
export class UpdateUserDto extends PartialType(CreateUserDto) {
  // Añadimos 'isActive' explícitamente ya que no está en CreateUserDto
  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser un valor booleano (true o false).' })
  isActive?: boolean;
}
