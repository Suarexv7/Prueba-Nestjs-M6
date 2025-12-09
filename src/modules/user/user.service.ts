// src/users/users.service.ts

import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt'; // Necesitas instalar: npm install bcryptjs @types/bcryptjs (si usas bcryptjs)

import { User } from './entities/user.entity';
// Asegúrate de que estas rutas a tus DTOs sean correctas
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  /**
   * Crea un nuevo usuario.
   * La contraseña se hashea antes de guardarla.
   */
  async create(createDto: CreateUserDto): Promise<User> {
    // 1. Verificar si el usuario ya existe (ej: por email único)
    const existingUser = await this.userRepository.findOne({
      where: { email: createDto.email },
    });
    if (existingUser) {
      throw new BadRequestException(
        'El correo electrónico ya está registrado.',
      );
    }

    // 2. Hashear la contraseña (Recomendado)
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(createDto.password, saltRounds);

    // 3. Crear la entidad
    const newUser = this.userRepository.create({
      ...createDto,
      password: hashedPassword, // Sobrescribir con la contraseña hasheada
    });

    // 4. Guardar en la base de datos
    return this.userRepository.save(newUser);
  }

  /**
   * Obtiene todos los usuarios activos.
   */
  async findAll(): Promise<User[]> {
    // Excluir la contraseña por seguridad
    return this.userRepository.find({
      where: { isActive: true },
      select: ['id', 'name', 'email', 'role', 'isActive', 'createdAt'],
    });
  }

  /**
   * Obtiene un solo usuario por ID.
   */
  async findOne(id: string): Promise<User> {
    // Excluir la contraseña por seguridad
    const user = await this.userRepository.findOne({
      where: { id, isActive: true },
      select: ['id', 'name', 'email', 'role', 'isActive', 'createdAt'],
    });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    return user;
  }

  /**
   * Obtiene un solo usuario por email (útil para la autenticación).
   * Incluye la contraseña para la verificación.
   */
  async findByEmail(email: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { email, isActive: true },
    });

    if (!user) {
      throw new NotFoundException(`Usuario con email ${email} no encontrado`);
    }

    return user;
  }

  /**
   * Actualiza un usuario por ID.
   * Maneja el hasheo de la contraseña si es proporcionada.
   */
  async update(id: string, updateDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id); // Verifica que el usuario exista

    // 1. Si se proporciona una nueva contraseña, hashearla
    if (updateDto.password) {
      const saltRounds = 10;
      updateDto.password = await bcrypt.hash(updateDto.password, saltRounds);
    }

    // 2. Fusionar los datos actualizados con la entidad existente
    this.userRepository.merge(user, updateDto);

    // 3. Guardar en la base de datos
    return this.userRepository.save(user);
  }

  /**
   * "Elimina" (desactiva) un usuario por ID.
   */
  async remove(id: string): Promise<User> {
    const user = await this.findOne(id); // Verifica que el usuario exista y esté activo

    user.isActive = false; // Desactivar

    return this.userRepository.save(user);
  }
}
