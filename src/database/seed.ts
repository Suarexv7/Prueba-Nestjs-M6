// src/database/seed.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

// IMPORTACIONES CORRECTAS según tu estructura
import { User, UserRole } from '../modules/user/entities/user.entity';
import { Category } from '../modules/category/entities/category.entity';
import { Client } from '../modules/client/entities/client.entity';
import { Technician } from '../modules/technician/entities/technician.entity';

async function seed() {
    const app = await NestFactory.createApplicationContext(AppModule);

    // Obtener repositorios
    const userRepository = app.get<Repository<User>>(getRepositoryToken(User));
    const categoryRepository = app.get<Repository<Category>>(getRepositoryToken(Category));
    const clientRepository = app.get<Repository<Client>>(getRepositoryToken(Client));
    const technicianRepository = app.get<Repository<Technician>>(getRepositoryToken(Technician));

    console.log(' Iniciando seeding...');

    try {
        // Limpiar datos existentes (en orden inverso por las relaciones)
        await technicianRepository.delete({});
        await clientRepository.delete({});
        await categoryRepository.delete({});
        await userRepository.delete({});

        console.log('  Datos anteriores eliminados');

        // Crear usuarios
        const hashedPassword = await bcrypt.hash('Password123!', 10);

        // 1. Crear Admin
        const adminUser = userRepository.create({
            name: 'Admin Usuario',
            email: 'admin@techhelpdesk.com',
            password: hashedPassword,
            role: UserRole.ADMIN,
        });
        await userRepository.save(adminUser);
        console.log('✅ Admin creado');

        // 2. Crear Técnicos (Users)
        const techUser1 = userRepository.create({
            name: 'Carlos Técnico',
            email: 'carlos@techhelpdesk.com',
            password: hashedPassword,
            role: UserRole.TECHNICIAN,
        });
        await userRepository.save(techUser1);

        const techUser2 = userRepository.create({
            name: 'María Técnico',
            email: 'maria@techhelpdesk.com',
            password: hashedPassword,
            role: UserRole.TECHNICIAN,
        });
        await userRepository.save(techUser2);
        console.log(' Usuarios técnicos creados');

        // 3. Crear Clientes (Users)
        const clientUser1 = userRepository.create({
            name: 'Juan Cliente',
            email: 'juan@cliente.com',
            password: hashedPassword,
            role: UserRole.CLIENT,
        });
        await userRepository.save(clientUser1);

        const clientUser2 = userRepository.create({
            name: 'Ana Cliente',
            email: 'ana@cliente.com',
            password: hashedPassword,
            role: UserRole.CLIENT,
        });
        await userRepository.save(clientUser2);
        console.log(' Usuarios clientes creados');

        // 4. Crear Categorías
        const categories = [
            {
                name: 'Solicitud',
                description: 'Solicitudes generales de servicio',
            },
            {
                name: 'Incidente de Hardware',
                description: 'Problemas relacionados con hardware',
            },
            {
                name: 'Incidente de Software',
                description: 'Problemas relacionados con software',
            },
        ];

        for (const cat of categories) {
            const category = categoryRepository.create(cat);
            await categoryRepository.save(category);
        }
        console.log(' Categorías creadas');

        // 5. Crear Perfiles de Técnicos
        const technician1 = technicianRepository.create({
            name: 'Carlos Técnico',
            specialty: 'Hardware y Redes',
            availability: true,
            user: techUser1,
        });
        await technicianRepository.save(technician1);

        const technician2 = technicianRepository.create({
            name: 'María Técnico',
            specialty: 'Software y Sistemas',
            availability: true,
            user: techUser2,
        });
        await technicianRepository.save(technician2);
        console.log(' Perfiles de técnicos creados');

        // 6. Crear Perfiles de Clientes
        const client1 = clientRepository.create({
            name: 'Juan Cliente',
            company: 'Empresa ABC',
            contactEmail: 'juan@cliente.com',
            phone: '3001234567',
            user: clientUser1,
        });
        await clientRepository.save(client1);

        const client2 = clientRepository.create({
            name: 'Ana Cliente',
            company: 'Empresa XYZ',
            contactEmail: 'ana@cliente.com',
            phone: '3009876543',
            user: clientUser2,
        });
        await clientRepository.save(client2);
        console.log(' Perfiles de clientes creados');

        console.log('\n Seeding completado exitosamente!');
        console.log('\n Credenciales de acceso:');
        console.log('┌─────────────────────────────────────────────────┐');
        console.log('│ Admin:      admin@techhelpdesk.com / Password123! │');
        console.log('│ Técnico 1:  carlos@techhelpdesk.com / Password123!│');
        console.log('│ Técnico 2:  maria@techhelpdesk.com / Password123! │');
        console.log('│ Cliente 1:  juan@cliente.com / Password123!       │');
        console.log('│ Cliente 2:  ana@cliente.com / Password123!        │');
        console.log('└─────────────────────────────────────────────────┘\n');

    } catch (error) {
        console.error(' Error durante el seeding:', error);
        throw error;
    } finally {
        await app.close();
    }
}

// Ejecutar el seeder
seed()
    .then(() => {
        console.log(' Proceso de seeding finalizado');
        process.exit(0);
    })
    .catch((error) => {
        console.error(' Error fatal en seeding:', error);
        process.exit(1);
    });