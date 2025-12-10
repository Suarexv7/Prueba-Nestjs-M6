// src/tickets/tickets.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketsService } from './ticket.service';
import { TicketsController } from './ticket.controller';
import { Ticket } from './entities/ticket.entity';
import { CategoriesModule } from '../category/category.module';
import { ClientsModule } from '../client/client.module';
import { TechniciansModule } from '../technician/technician.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ticket]),
    CategoriesModule,
    ClientsModule,
    TechniciansModule,
  ],
  controllers: [TicketsController],
  providers: [TicketsService],
  exports: [TicketsService],
})
export class TicketsModule {}