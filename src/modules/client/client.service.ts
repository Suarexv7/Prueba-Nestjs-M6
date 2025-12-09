// src/client/clients.service.ts

import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './entities/client.entity';
import { UsersService } from '../user/user.service'; // Necesario para crear el usuario asociado
import { UserRole } from '../user/entities/user.entity';

// Asumimos DTOs: CreateClientDto, UpdateClientDto

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private clientRepository: Repository<Client>,
    private usersService: UsersService,
  ) {}

  // Crear Cliente: Requiere crear primero el usuario asociado con rol CLIENT
  async create(createDto): Promise<Client> {
    const { name, contactEmail, password, ...clientData } = createDto;

    // 1. Crear el usuario con rol CLIENT
    const newUser = await this.usersService.create({
      name,
      email: contactEmail,
      password,
      role: UserRole.CLIENT,
    });

    // 2. Crear el Cliente vinculado
    const newClient = this.clientRepository.create({
      ...clientData,
      name,
      contactEmail,
      user: newUser,
    });

    return this.clientRepository.save(newClient);
  }

  async findAll(): Promise<Client[]> {
    return this.clientRepository.find({ relations: ['user'] });
  }

  async findOne(id: string): Promise<Client> {
    const client = await this.clientRepository.findOne({
      where: { id },
      relations: ['user'],
    });
    if (!client) {
      throw new NotFoundException(`Cliente con ID "${id}" no encontrado.`);
    }
    return client;
  }

  // La actualización del cliente también debería actualizar el usuario subyacente
  async update(id: string, updateDto): Promise<Client> {
    const client = await this.findOne(id);

    Object.assign(client, updateDto);

    // Si hay cambios en los campos del usuario (p. ej., name, email, password), usar UsersService
    if (updateDto.name || updateDto.contactEmail || updateDto.password) {
      await this.usersService.update(client.user.id, {
        name: updateDto.name || client.user.name,
        email: updateDto.contactEmail || client.user.email,
        password: updateDto.password,
      });
    }

    return this.clientRepository.save(client);
  }

  async remove(id: string): Promise<void> {
    const client = await this.findOne(id);

    // Eliminar la entidad Client (CASCADE eliminará el User asociado si está configurado en TypeORM)
    await this.clientRepository.delete(id);

    // Si no hay CASCADE, se debería eliminar el usuario manualmente:
    // await this.usersService.remove(client.user.id);
  }
}
