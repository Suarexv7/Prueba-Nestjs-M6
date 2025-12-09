// src/technician/technicians.controller.ts

import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { TechniciansService } from './technician.service';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guards';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../user/entities/user.entity';

// Asumimos DTOs: CreateTechnicianDto, UpdateTechnicianDto

@ApiTags('Technicians (Admin Only)')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN) // CRUD de Técnicos solo para Admin
@Controller('technicians')
export class TechniciansController {
  constructor(private readonly techniciansService: TechniciansService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo técnico' })
  create(@Body() createDto) {
    return this.techniciansService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los técnicos' })
  findAll() {
    return this.techniciansService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener técnico por ID' })
  findOne(@Param('id') id: string) {
    return this.techniciansService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar técnico por ID' })
  update(@Param('id') id: string, @Body() updateDto) {
    return this.techniciansService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar técnico por ID' })
  remove(@Param('id') id: string) {
    return this.techniciansService.remove(id);
  }
}
