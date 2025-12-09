// src/tickets/tickets.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BadRequestException, NotFoundException } from '@nestjs/common';

import { TicketsService } from '../ticket/ticket.service';
import { Ticket, TicketStatus, TicketPriority } from './entities/ticket.entity';
import { Category } from '../category/entities/category.entity';
import { Client } from '../client/entities/client.entity';
import { Technician } from '../technician/entities/technician.entity';
import { User, UserRole } from '../user/entities/user.entity';

describe('TicketsService', () => {
  let service: TicketsService;
  let ticketRepository: Repository<Ticket>;
  let categoryRepository: Repository<Category>;
  let clientRepository: Repository<Client>;
  let technicianRepository: Repository<Technician>;

  const mockUser: User = {
    id: 'user-1',
    name: 'Test User',
    email: 'test@example.com',
    password: 'hashed',
    role: UserRole.CLIENT,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockCategory: Category = {
    id: 'cat-1',
    name: 'Hardware',
    description: 'Hardware issues',
    isActive: true,
    tickets: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockClient: Client = {
    id: 'client-1',
    name: 'Test Client',
    company: 'Test Company',
    contactEmail: 'client@test.com',
    phone: '1234567890',
    user: mockUser,
    tickets: [],
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockTicket: Ticket = {
    id: 'ticket-1',
    title: 'Test Ticket',
    description: 'Test Description',
    status: TicketStatus.OPEN,
    priority: TicketPriority.MEDIUM,
    category: mockCategory,
    categoryId: 'cat-1',
    client: mockClient,
    clientId: 'client-1',
    technician: null,
    technicianId: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TicketsService,
        {
          provide: getRepositoryToken(Ticket),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn(),
            findOne: jest.fn(),
            count: jest.fn(),
            remove: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(Category),
          useValue: {
            findOne: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(Client),
          useValue: {
            findOne: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(Technician),
          useValue: {
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<TicketsService>(TicketsService);
    ticketRepository = module.get<Repository<Ticket>>(
      getRepositoryToken(Ticket),
    );
    categoryRepository = module.get<Repository<Category>>(
      getRepositoryToken(Category),
    );
    clientRepository = module.get<Repository<Client>>(
      getRepositoryToken(Client),
    );
    technicianRepository = module.get<Repository<Technician>>(
      getRepositoryToken(Technician),
    );
  });

  describe('create', () => {
    it('debe crear un ticket exitosamente para un cliente', async () => {
      const createDto = {
        title: 'New Ticket',
        description: 'Description',
        priority: TicketPriority.HIGH,
        categoryId: 'cat-1',
      };

      jest.spyOn(categoryRepository, 'findOne').mockResolvedValue(mockCategory);
      jest.spyOn(clientRepository, 'findOne').mockResolvedValue(mockClient);
      jest.spyOn(ticketRepository, 'create').mockReturnValue(mockTicket);
      jest.spyOn(ticketRepository, 'save').mockResolvedValue(mockTicket);

      const result = await service.create(createDto, mockUser);

      expect(result).toEqual(mockTicket);
      expect(categoryRepository.findOne).toHaveBeenCalledWith({
        where: { id: createDto.categoryId, isActive: true },
      });
      expect(ticketRepository.save).toHaveBeenCalled();
    });

    it('debe lanzar NotFoundException si la categoría no existe', async () => {
      const createDto = {
        title: 'New Ticket',
        description: 'Description',
        priority: TicketPriority.HIGH,
        categoryId: 'invalid-cat',
      };

      jest.spyOn(categoryRepository, 'findOne').mockResolvedValue(null);

      await expect(service.create(createDto, mockUser)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('updateStatus', () => {
    it('debe actualizar el estado del ticket correctamente', async () => {
      const updateDto = { status: TicketStatus.IN_PROGRESS };
      const updatedTicket = { ...mockTicket, status: TicketStatus.IN_PROGRESS };

      jest.spyOn(service, 'findOne').mockResolvedValue(mockTicket);
      jest.spyOn(ticketRepository, 'save').mockResolvedValue(updatedTicket);

      const adminUser = { ...mockUser, role: UserRole.ADMIN };
      const result = await service.updateStatus(
        'ticket-1',
        updateDto,
        adminUser,
      );

      expect(result.status).toBe(TicketStatus.IN_PROGRESS);
      expect(ticketRepository.save).toHaveBeenCalled();
    });

    it('debe lanzar BadRequestException para transición inválida', async () => {
      const closedTicket = { ...mockTicket, status: TicketStatus.CLOSED };
      const updateDto = { status: TicketStatus.OPEN };

      jest.spyOn(service, 'findOne').mockResolvedValue(closedTicket);

      const adminUser = { ...mockUser, role: UserRole.ADMIN };

      await expect(
        service.updateStatus('ticket-1', updateDto, adminUser),
      ).rejects.toThrow(BadRequestException);
    });
  });
});
