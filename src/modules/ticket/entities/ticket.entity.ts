import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Category } from 'src/modules/category/entities/category.entity';
import { Client } from 'src/modules/client/entities/client.entity';
import { Technician } from 'src/modules/technician/entities/technician.entity';

export enum TicketStatus {
  OPEN = 'Abierto',
  IN_PROGRESS = 'En progreso',
  RESOLVED = 'Resuelto',
  CLOSED = 'Cerrado',
}

export enum TicketPriority {
  LOW = 'Baja',
  MEDIUM = 'Media',
  HIGH = 'Alta',
  URGENT = 'Urgente',
}

@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 200 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: TicketStatus,
    default: TicketStatus.OPEN,
  })
  status: TicketStatus;

  @Column({
    type: 'enum',
    enum: TicketPriority,
    default: TicketPriority.MEDIUM,
  })
  priority: TicketPriority;

  @ManyToOne(() => Category, (category) => category.tickets, {
    eager: true,
    nullable: false,
  })
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @Column()
  categoryId: string;

  @ManyToOne(() => Client, (client) => client.tickets, {
    eager: true,
    nullable: false,
  })
  @JoinColumn({ name: 'clientId' })
  client: Client;

  @Column()
  clientId: string;

  @Column({ nullable: true })
  technicianId: string | null; // Columna de clave externa

  @ManyToOne(() => Technician, (tech) => tech.tickets, { nullable: true })
  @JoinColumn({ name: 'technicianId' })
  technician: Technician | null; // Propiedad de relación
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
