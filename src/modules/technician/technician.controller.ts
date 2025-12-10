// src/technicians/technicians.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { TechniciansService } from './technician.service';
import { CreateTechnicianDto } from './dto/create-technician.dto';
import { UpdateTechnicianDto } from './dto/update-technician.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guards';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../user/entities/user.entity';

@ApiTags('Técnicos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('technicians')
export class TechniciansController {
  constructor(private readonly techniciansService: TechniciansService) {}

  @Post()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Crear perfil de técnico (Solo Admin)' })
  @ApiResponse({
    status: 201,
    description: 'Técnico creado exitosamente',
    example: {
      success: true,
      data: {
        id: 'uuid',
        name: 'Carlos Técnico',
        specialty: 'Hardware y Redes',
        availability: true,
        isActive: true,
      },
      message: 'Técnico creado exitosamente',
    },
  })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @ApiResponse({ status: 400, description: 'El usuario debe tener rol de técnico' })
  @ApiResponse({ status: 409, description: 'El usuario ya tiene un perfil de técnico' })
  create(@Body() createTechnicianDto: CreateTechnicianDto) {
    return this.techniciansService.create(createTechnicianDto);
  }

  @Get()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Listar todos los técnicos (Solo Admin)' })
  @ApiResponse({
    status: 200,
    description: 'Lista de técnicos',
  })
  findAll() {
    return this.techniciansService.findAll();
  }

  @Get('available')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Listar técnicos disponibles (Solo Admin)' })
  @ApiResponse({
    status: 200,
    description: 'Lista de técnicos disponibles',
  })
  findAvailable() {
    return this.techniciansService.findAvailable();
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.TECHNICIAN)
  @ApiOperation({ summary: 'Obtener técnico por ID' })
  @ApiParam({ name: 'id', description: 'UUID del técnico', type: 'string' })
  @ApiResponse({ status: 200, description: 'Técnico encontrado' })
  @ApiResponse({ status: 404, description: 'Técnico no encontrado' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.techniciansService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Actualizar técnico (Solo Admin)' })
  @ApiParam({ name: 'id', description: 'UUID del técnico', type: 'string' })
  @ApiResponse({ status: 200, description: 'Técnico actualizado exitosamente' })
  @ApiResponse({ status: 404, description: 'Técnico no encontrado' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateTechnicianDto: UpdateTechnicianDto,
  ) {
    return this.techniciansService.update(id, updateTechnicianDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Desactivar técnico (Solo Admin)' })
  @ApiParam({ name: 'id', description: 'UUID del técnico', type: 'string' })
  @ApiResponse({ status: 200, description: 'Técnico desactivado exitosamente' })
  @ApiResponse({ status: 404, description: 'Técnico no encontrado' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.techniciansService.remove(id);
  }
}