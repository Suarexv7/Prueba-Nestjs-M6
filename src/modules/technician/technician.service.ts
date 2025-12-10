// src/technicians/technicians.service.ts
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Technician } from './entities/technician.entity';
import { User, UserRole } from '../user/entities/user.entity';
import { CreateTechnicianDto } from './dto/create-technician.dto';
import { UpdateTechnicianDto } from './dto/update-technician.dto';

@Injectable()
export class TechniciansService {
  constructor(
    @InjectRepository(Technician)
    private readonly technicianRepository: Repository<Technician>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createTechnicianDto: CreateTechnicianDto) {
    const { name, specialty, availability, userId } = createTechnicianDto;

    // Verificar que el usuario existe
    const user = await this.userRepository.findOne({
      where: { id: userId, isActive: true },
    });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    // Verificar que el usuario tenga rol de técnico
    if (user.role !== UserRole.TECHNICIAN) {
      throw new BadRequestException('El usuario debe tener rol de técnico');
    }

    // Verificar que el usuario no tenga ya un perfil de técnico
    const existingTechnician = await this.technicianRepository.findOne({
      where: { user: { id: userId } },
    });

    if (existingTechnician) {
      throw new ConflictException('El usuario ya tiene un perfil de técnico');
    }

    // Crear técnico
    const technician = this.technicianRepository.create({
      name,
      specialty,
      availability: availability ?? true,
      user,
    });

    return this.technicianRepository.save(technician);
  }

  async findAll() {
    return this.technicianRepository.find({
      where: { isActive: true },
      relations: ['user'],
      order: { name: 'ASC' },
    });
  }

  async findAvailable() {
    return this.technicianRepository.find({
      where: { isActive: true, availability: true },
      relations: ['user'],
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string) {
    const technician = await this.technicianRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!technician) {
      throw new NotFoundException(`Técnico con ID ${id} no encontrado`);
    }

    return technician;
  }

  async findByUserId(userId: string) {
    const technician = await this.technicianRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!technician) {
      throw new NotFoundException('Perfil de técnico no encontrado para este usuario');
    }

    return technician;
  }

  async update(id: string, updateTechnicianDto: UpdateTechnicianDto) {
    const technician = await this.findOne(id);

    // Actualizar técnico
    Object.assign(technician, updateTechnicianDto);
    return this.technicianRepository.save(technician);
  }

  async remove(id: string) {
    const technician = await this.findOne(id);

    // Soft delete
    technician.isActive = false;
    await this.technicianRepository.save(technician);

    return {
      message: 'Técnico desactivado correctamente',
      id: technician.id,
    };
  }
}