// src/clients/clients.service.ts
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './entities/client.entity';
import { User, UserRole } from '../user/entities/user.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createClientDto: CreateClientDto) {
    const { name, company, contactEmail, phone, userId } = createClientDto;

    // Verificar que el usuario existe
    const user = await this.userRepository.findOne({
      where: { id: userId, isActive: true },
    });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    // Verificar que el usuario tenga rol de cliente
    if (user.role !== UserRole.CLIENT) {
      throw new BadRequestException('El usuario debe tener rol de cliente');
    }

    // Verificar que el usuario no tenga ya un perfil de cliente
    const existingClient = await this.clientRepository.findOne({
      where: { user: { id: userId } },
    });

    if (existingClient) {
      throw new ConflictException('El usuario ya tiene un perfil de cliente');
    }

    // Crear cliente
    const client = this.clientRepository.create({
      name,
      company,
      contactEmail,
      phone,
      user,
    });

    return this.clientRepository.save(client);
  }

  async findAll() {
    return this.clientRepository.find({
      where: { isActive: true },
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const client = await this.clientRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!client) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    return client;
  }

  async findByUserId(userId: string) {
    const client = await this.clientRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });

    if (!client) {
      throw new NotFoundException('Perfil de cliente no encontrado para este usuario');
    }

    return client;
  }

  async update(id: string, updateClientDto: UpdateClientDto) {
    const client = await this.findOne(id);

    // Actualizar cliente
    Object.assign(client, updateClientDto);
    return this.clientRepository.save(client);
  }

  async remove(id: string) {
    const client = await this.findOne(id);

    // Soft delete
    client.isActive = false;
    await this.clientRepository.save(client);

    return {
      message: 'Cliente desactivado correctamente',
      id: client.id,
    };
  }
}