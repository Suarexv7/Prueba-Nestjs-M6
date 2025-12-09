// src/tickets/dto/assign-technician.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsUUID } from 'class-validator';

export class AssignTechnicianDto {
  @ApiProperty({ example: 'uuid-de-tecnico' })
  @IsUUID()
  @IsNotEmpty()
  technicianId: string;
}
