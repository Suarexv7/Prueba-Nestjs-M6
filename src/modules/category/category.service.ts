// src/category/categories.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';

// Asumimos DTOs: CreateCategoryDto, UpdateCategoryDto

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async create(createDto): Promise<Category> {
    const newCategory = this.categoryRepository.create(createDto);
    return this.categoryRepository.save(newCategory);
  }

  // Listar solo las categorías activas (para tickets) o todas (para Admin)
  async findAll(isActive?: boolean): Promise<Category[]> {
    const where = isActive !== undefined ? { isActive } : {};
    return this.categoryRepository.find({ where });
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException(`Categoría con ID "${id}" no encontrada.`);
    }
    return category;
  }

  async update(id: string, updateDto): Promise<Category> {
    const category = await this.findOne(id);
    Object.assign(category, updateDto);
    return this.categoryRepository.save(category);
  }

  async remove(id: string): Promise<void> {
    const result = await this.categoryRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Categoría con ID "${id}" no encontrada.`);
    }
  }
}
