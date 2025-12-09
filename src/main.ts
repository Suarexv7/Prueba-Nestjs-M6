// src/main.ts
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filter/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuración global
  const configService = app.get(ConfigService);
  const port = configService.get('PORT') || 3000;

  // CORS
  app.enableCors();

  // Prefijo global
  app.setGlobalPrefix('api/v1');

  // Pipes de validación
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Exception Filter
  app.useGlobalFilters(new HttpExceptionFilter());

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('TechHelpDesk API')
    .setDescription(
      'API REST para sistema de soporte técnico - Gestión de tickets, usuarios y técnicos',
    )
    .setVersion('1.0')
    .addTag('Autenticación', 'Endpoints de registro y login')
    .addTag('Usuarios', 'Gestión de usuarios del sistema')
    .addTag('Tickets', 'Gestión de tickets de soporte')
    .addTag('Categorías', 'Categorías de incidencias')
    .addTag('Clientes', 'Gestión de clientes')
    .addTag('Técnicos', 'Gestión de técnicos')
    .addBearerAuth()
    .addServer(`http://localhost:${port}`, 'Servidor de desarrollo')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'TechHelpDesk API Docs',
    customCss: '.swagger-ui .topbar { display: none }',
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
      filter: true,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
    },
  });

  await app.listen(port);

  console.log(`\n Aplicación ejecutándose en: http://localhost:${port}`);
  console.log(` Documentación Swagger: http://localhost:${port}/api/docs`);
  console.log(` API Base URL: http://localhost:${port}/api/v1\n`);
}

bootstrap();
