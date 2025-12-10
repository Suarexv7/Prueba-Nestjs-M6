// src/tickets/tickets.service.ts
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Ticket, TicketStatus } from './entities/ticket.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';
import { AssignTechnicianDto } from '../technician/dto/assing-technician.dto';
import { Category } from '../category/entities/category.entity';
import { Client } from '../client/entities/client.entity';
import { Technician } from '../technician/entities/technician.entity';
import { User, UserRole } from '../user/entities/user.entity';

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private readonly ticketRepository: Repository<Ticket>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
    @InjectRepository(Technician)
    private readonly technicianRepository: Repository<Technician>,
  ) {}

  async create(createTicketDto: CreateTicketDto, user: User) {
    const { title, description, priority, categoryId, clientId } =
      createTicketDto;

    const category = await this.categoryRepository.findOne({
      where: { id: categoryId, isActive: true },
    });

    if (!category) {
      throw new NotFoundException('Categoría no encontrada');
    }

    let client!: Client;

    if (user.role === UserRole.CLIENT) {
      const clientProfile = await this.clientRepository.findOne({
        where: { user: { id: user.id } },
      });

      if (!clientProfile) {
        throw new NotFoundException('Perfil de cliente no encontrado');
      }

      client = clientProfile;
    } else if (clientId) {
      client = await this.getClientOrFail(clientId);
    } else {
      throw new BadRequestException('Se requiere un cliente válido');
    }

    const ticket = this.ticketRepository.create({
      title,
      description,
      priority,
      category,
      client,
      status: TicketStatus.OPEN,
    });

    return this.ticketRepository.save(ticket);
  }

  async findAll() {
    return this.ticketRepository.find({
      relations: ['category', 'client', 'technician'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const ticket = await this.ticketRepository.findOne({
      where: { id },
      relations: ['category', 'client', 'technician'],
    });

    if (!ticket) {
      throw new NotFoundException(`Ticket con ID ${id} no encontrado`);
    }

    return ticket;
  }

  async findByClient(clientId: string) {
    const client = await this.clientRepository.findOne({
      where: { id: clientId },
    });

    if (!client) {
      throw new NotFoundException('Cliente no encontrado');
    }

    return this.ticketRepository.find({
      where: { clientId },
      relations: ['category', 'client', 'technician'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByTechnician(technicianId: string) {
    const technician = await this.technicianRepository.findOne({
      where: { id: technicianId },
    });

    if (!technician) {
      throw new NotFoundException('Técnico no encontrado');
    }

    return this.ticketRepository.find({
      where: { technicianId },
      relations: ['category', 'client', 'technician'],
      order: { createdAt: 'DESC' },
    });
  }

  async updateStatus(
    id: string,
    updateStatusDto: UpdateTicketStatusDto,
    user: User,
  ) {
    const ticket = await this.findOne(id);
    const { status } = updateStatusDto;

    this.validateStatusTransition(ticket.status, status);

    if (user.role === UserRole.TECHNICIAN) {
      const technician = await this.technicianRepository.findOne({
        where: { user: { id: user.id } },
      });

      if (!technician || ticket.technicianId !== technician.id) {
        throw new ForbiddenException(
          'No tienes permiso para actualizar este ticket',
        );
      }
    }

    ticket.status = status;
    return this.ticketRepository.save(ticket);
  }

  async assignTechnician(id: string, assignDto: AssignTechnicianDto) {
    const ticket = await this.findOne(id);
    const { technicianId } = assignDto;

    const technician = await this.technicianRepository.findOne({
      where: { id: technicianId, isActive: true, availability: true },
    });

    if (!technician) {
      throw new NotFoundException('Técnico no encontrado o no disponible');
    }

    const inProgressCount = await this.ticketRepository.count({
      where: {
        technicianId,
        status: TicketStatus.IN_PROGRESS,
      },
    });

    if (inProgressCount >= 5) {
      throw new BadRequestException(
        'El técnico ya tiene el máximo de tickets en progreso (5)',
      );
    }

    ticket.technician = technician;
    return this.ticketRepository.save(ticket);
  }

  private validateStatusTransition(
    currentStatus: TicketStatus,
    newStatus: TicketStatus,
  ) {
    const validTransitions: Record<TicketStatus, TicketStatus[]> = {
      [TicketStatus.OPEN]: [TicketStatus.IN_PROGRESS],
      [TicketStatus.IN_PROGRESS]: [TicketStatus.RESOLVED, TicketStatus.OPEN],
      [TicketStatus.RESOLVED]: [TicketStatus.CLOSED, TicketStatus.IN_PROGRESS],
      [TicketStatus.CLOSED]: [],
    };

    if (!validTransitions[currentStatus].includes(newStatus)) {
      throw new BadRequestException(
        `No se puede cambiar el estado de "${currentStatus}" a "${newStatus}"`,
      );
    }
  }

  async remove(id: string) {
    const ticket = await this.findOne(id);
    await this.ticketRepository.remove(ticket);
    return { message: 'Ticket eliminado correctamente' };
  }

  private async getClientOrFail(clientId: string): Promise<Client> {
    const client = await this.clientRepository.findOne({
      where: { id: clientId },
    });

    if (!client) {
      throw new NotFoundException('Cliente no encontrado');
    }

    return client;
  }
}
