🎫 TechHelpDesk - Sistema de Soporte Técnico
API REST desarrollada con NestJS, TypeORM y PostgreSQL para la gestión integral de tickets de soporte técnico.

👨‍💻 Información del Desarrollador
Nombre: [Tu Nombre]
Clan: [Tu Clan]
Proyecto: Módulo Node.js con NestJS y TypeORM

📋 Descripción del Proyecto
TechHelpDesk es un sistema completo de gestión de tickets de soporte técnico que permite:

✅ Registro y autenticación de usuarios con JWT
🎭 Sistema de roles (Administrador, Técnico, Cliente)
🎫 Gestión completa del ciclo de vida de tickets
📊 Control de estados y categorías
👥 Asignación inteligente de técnicos
📈 Historial y seguimiento de tickets
🚀 Tecnologías Utilizadas
Framework: NestJS 10.x
Base de Datos: PostgreSQL 15
ORM: TypeORM
Autenticación: JWT (Passport)
Validación: class-validator, class-transformer
Documentación: Swagger/OpenAPI
Testing: Jest
Containerización: Docker & Docker Compose
📁 Estructura del Proyecto
tech-helpdesk-api/
├── src/
│   ├── auth/                 # Módulo de autenticación
│   │   ├── decorators/       # Decoradores personalizados
│   │   ├── guards/           # Guards de autenticación y roles
│   │   ├── strategies/       # Estrategia JWT
│   │   └── dto/              # DTOs de auth
│   ├── users/                # Gestión de usuarios
│   ├── tickets/              # Gestión de tickets
│   ├── categories/           # Categorías de incidencias
│   ├── clients/              # Gestión de clientes
│   ├── technicians/          # Gestión de técnicos
│   ├── common/               # Utilidades comunes
│   │   ├── interceptors/     # Interceptor de respuestas
│   │   └── filters/          # Filtros de excepciones
│   ├── database/             # Scripts de seeding
│   └── main.ts               # Punto de entrada
├── test/                     # Pruebas unitarias
├── .env.example              # Plantilla de variables de entorno
├── docker-compose.yml        # Configuración Docker
└── README.md
⚙️ Instalación y Configuración
Requisitos Previos
Node.js >= 18.x
PostgreSQL >= 13.x
npm o yarn
Docker (opcional)
1️⃣ Clonar el Repositorio
bash
git clone https://github.com/tu-usuario/tech-helpdesk-api.git
cd tech-helpdesk-api
2️⃣ Instalar Dependencias
bash
npm install
3️⃣ Configurar Variables de Entorno
Copiar el archivo .env.example a .env y configurar:

env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password
DB_DATABASE=techhelpdesk

# JWT
JWT_SECRET=tu-super-secreto-jwt-key-cambiar-en-produccion
JWT_EXPIRES_IN=24h

# Application
PORT=3000
NODE_ENV=development
4️⃣ Crear la Base de Datos
bash
# Conectarse a PostgreSQL
psql -U postgres

# Crear la base de datos
CREATE DATABASE techhelpdesk;
\q
5️⃣ Ejecutar Migraciones (Automático con synchronize)
El proyecto usa synchronize: true en desarrollo, creando tablas automáticamente.

6️⃣ Poblar la Base de Datos (Seeder)
bash
npm run seed
Credenciales generadas:

Rol	Email	Contraseña
Admin	admin@techhelpdesk.com	Password123!
Técnico	carlos@techhelpdesk.com	Password123!
Técnico	maria@techhelpdesk.com	Password123!
Cliente	juan@cliente.com	Password123!
Cliente	ana@cliente.com	Password123!
7️⃣ Iniciar la Aplicación
bash
# Desarrollo
npm run start:dev

# Producción
npm run build
npm run start:prod
🐳 Instalación con Docker
Opción Rápida (Docker Compose)
bash
# Construir e iniciar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down
Ejecutar Seeder en Docker
bash
docker-compose exec api npm run seed
📚 Documentación de la API (Swagger)
Una vez iniciada la aplicación, acceder a:

URL: http://localhost:3000/api/docs

Ejemplos de Endpoints Principales
🔐 Autenticación
POST /api/v1/auth/register

json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "Password123!",
  "role": "client"
}
POST /api/v1/auth/login

json
{
  "email": "admin@techhelpdesk.com",
  "password": "Password123!"
}
🎫 Tickets
POST /api/v1/tickets (Requiere autenticación)

json
{
  "title": "Problema con impresora",
  "description": "La impresora no enciende",
  "priority": "media",
  "categoryId": "uuid-de-categoria"
}
GET /api/v1/tickets - Listar todos los tickets
GET /api/v1/tickets/:id - Obtener ticket específico
GET /api/v1/tickets/client/:id - Historial por cliente
GET /api/v1/tickets/technician/:id - Tickets por técnico

PATCH /api/v1/tickets/:id/status

json
{
  "status": "en_progreso"
}
PATCH /api/v1/tickets/:id/assign

json
{
  "technicianId": "uuid-del-tecnico"
}
📂 Categorías
GET /api/v1/categories - Listar categorías
POST /api/v1/categories - Crear categoría (Admin)

🧪 Pruebas
Ejecutar Pruebas Unitarias
bash
# Todas las pruebas
npm run test

# Pruebas con cobertura
npm run test:cov

# Pruebas en modo watch
npm run test:watch
Cobertura Mínima
✅ Cobertura actual: >40% (según requerimiento)

Pruebas implementadas:

✅ Creación de tickets
✅ Cambio de estado de tickets
✅ Validación de transiciones de estado
✅ Asignación de técnicos
🎭 Roles y Permisos
Administrador
✅ CRUD completo de usuarios
✅ CRUD completo de técnicos
✅ CRUD completo de clientes
✅ CRUD completo de categorías
✅ CRUD completo de tickets
✅ Asignar técnicos a tickets
Técnico
✅ Ver tickets asignados
✅ Actualizar estado de tickets propios
✅ Ver historial de tickets
Cliente
✅ Crear nuevos tickets
✅ Ver su historial de tickets
✅ Consultar estado de sus tickets
🔄 Estados de Tickets
Flujo de estados válidos:

Abierto → En Progreso → Resuelto → Cerrado
    ↑         ↓           ↓
    └─────────┴───────────┘
Estados disponibles:

abierto - Ticket recién creado
en_progreso - Técnico trabajando
resuelto - Problema solucionado
cerrado - Ticket finalizado
⚠️ Validaciones Implementadas
✅ No se puede crear ticket sin categoría válida
✅ No se puede crear ticket sin cliente válido
✅ Técnico máximo 5 tickets "en progreso" simultáneos
✅ Estados solo siguen transiciones válidas
✅ DTOs validados con class-validator
✅ Manejo de errores con HttpException

🗄️ Modelo de Base de Datos
Entidades Principales
User

id (UUID)
name
email (unique)
password (hashed)
role (enum)
timestamps
Category

id (UUID)
name (unique)
description
timestamps
Ticket

id (UUID)
title
description
status (enum)
priority (enum)
categoryId (FK)
clientId (FK)
technicianId (FK, nullable)
timestamps
Client

id (UUID)
name
company
contactEmail
phone
userId (FK)
timestamps
Technician

id (UUID)
name
specialty
availability
userId (FK)
timestamps
📊 Scripts Disponibles
bash
npm run start          # Iniciar en modo normal
npm run start:dev      # Modo desarrollo con watch
npm run start:prod     # Modo producción
npm run build          # Compilar proyecto
npm run seed           # Poblar base de datos
npm run test           # Ejecutar pruebas
npm run test:cov       # Pruebas con cobertura
npm run lint           # Lint del código
npm run format         # Formatear código
🔒 Seguridad
✅ Contraseñas hasheadas con bcrypt
✅ Autenticación JWT
✅ Guards de roles
✅ Validación de DTOs
✅ Variables de entorno seguras
✅ CORS habilitado
✅ Sanitización de inputs
📦 Dump de Base de Datos
El archivo database_dump.sql contiene:

Esquema completo de tablas
Datos iniciales (seeders)
Constraints y relaciones
Índices
Restaurar dump:

bash
psql -U postgres -d techhelpdesk < database_dump.sql
🛠️ Principios SOLID Aplicados
S - Single Responsibility: Cada servicio tiene una responsabilidad única
O - Open/Closed: Extensible mediante decoradores y guards
L - Liskov Substitution: Interfaces bien definidas
I - Interface Segregation: DTOs específicos por operación
D - Dependency Injection: Inyección nativa de NestJS
📞 Soporte y Contacto
Issues: GitHub Issues
Email: tu-email@example.com

📝 Licencia
MIT License - Ver archivo LICENSE para más detalles

✨ Características Adicionales Implementadas
✅ Docker y Docker Compose
✅ Interceptor de respuestas estándar
✅ Exception Filter personalizado
✅ Decoradores personalizados (@CurrentUser, @Roles)
✅ Swagger con ejemplos completos
✅ Pruebas unitarias con Jest
✅ Seeders automáticos
✅ Validaciones robustas
✅ Arquitectura modular
Desarrollado con ❤️ usando NestJS

