// src/tickets/dto/create-ticket.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { TicketPriority } from '../entities/ticket.entity';

export class CreateTicketDto {
  @ApiProperty({ example: 'Problema con impresora HP' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'La impresora no enciende después de la actualización',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ enum: TicketPriority, example: TicketPriority.MEDIUM })
  @IsEnum(TicketPriority)
  @IsOptional()
  priority?: TicketPriority;

  @ApiProperty({ example: 'uuid-de-categoria' })
  @IsUUID()
  @IsNotEmpty()
  categoryId: string;

  @ApiProperty({ example: 'uuid-de-cliente', required: false })
  @IsUUID()
  @IsOptional()
  clientId?: string;
}
