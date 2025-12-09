// src/technician/technicians.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Technician } from './entities/technician.entity';

// Asumimos DTOs: CreateTechnicianDto, UpdateTechnicianDto

@Injectable()
export class TechniciansService {
  constructor(
    @InjectRepository(Technician)
    private technicianRepository: Repository<Technician>,
  ) {}

  async create(createDto): Promise<Technician> {
    const newTechnician = this.technicianRepository.create(createDto);
    return this.technicianRepository.save(newTechnician);
  }

  async findAll(): Promise<Technician[]> {
    return this.technicianRepository.find();
  }

  async findOne(id: string): Promise<Technician> {
    const technician = await this.technicianRepository.findOne({ where: { id }  });
    if (!technician) {
      throw new NotFoundException(`Técnico con ID "${id}" no encontrado.`);
    }
    return technician;
  }

  async update(id: string, updateDto): Promise<Technician> {
    const technician = await this.findOne(id);
    Object.assign(technician, updateDto);
    return this.technicianRepository.save(technician);
  }

  async remove(id: string): Promise<void> {
    const result = await this.technicianRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Técnico con ID "${id}" no encontrado.`);
    }
  }
}
