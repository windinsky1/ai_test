# Express TypeScript Web Application

A modern web application built with Express.js and TypeScript.

## Features

- 🚀 Express.js framework
- 📘 TypeScript for type safety
- 🎯 RESTful API with demo endpoints
- 📁 Organized folder structure
- 🗄️ MySQL database with TypeORM
- 🔴 Redis caching support
- 🔧 Development tools (nodemon, ts-node)

## Project Structure

```
.
├── src/
│   ├── index.ts              # Main entry point
│   ├── config.ts             # Configuration
│   ├── controllers/          # Request handlers
│   │   ├── userController.ts
│   │   └── postController.ts
│   ├── routes/               # Route definitions
│   │   ├── index.ts
│   │   ├── userRoutes.ts
│   │   └── postRoutes.ts
│   ├── entities/             # TypeORM entities
│   │   ├── User.ts
│   │   └── Post.ts
│   ├── database/             # Database configuration
│   │   ├── dataSource.ts    # MySQL connection
│   │   └── redisClient.ts   # Redis connection
│   ├── middleware/           # Custom middleware
│   │   └── errorHandler.ts
│   └── types/                # TypeScript types
│       └── index.ts
├── public/                   # Static files
├── dist/                     # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
├── env.example               # Environment variables template
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MySQL (v8 or higher)
- Redis (v7 or higher)

## Installation

```bash
# Install dependencies
npm install

# Copy environment variables file
cp env.example .env

# Edit .env file with your database credentials
```

## Database Setup

### MySQL Setup

1. Create a MySQL database:
```sql
CREATE DATABASE express_app;
```

2. Update your `.env` file with MySQL credentials:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=windinsky
DB_PASSWORD=123456
DB_NAME=express_app
DB_SYNCHRONIZE=true
```

Note: The credentials shown above (DB_USER=windinsky / DB_PASSWORD=123456) are documented here only as an example for testing. They are not secure—do not use them in production. Prefer setting `DB_USER` and `DB_PASSWORD` via environment variables or a secrets manager.

### Redis Setup

1. Start Redis server:
```bash
# Windows (if using Redis for Windows)
redis-server

# Linux/Mac
redis-server
```

2. Update your `.env` file with Redis credentials (if needed):
```env
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0
```

## Usage

### Development Mode (with hot reload)
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Start production server
```bash
npm run build
npm start
```

## API Endpoints

### Health Check
- `GET /api/health` - Check server status

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user info

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create new post

## API Examples

### Create User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'
```

### Get All Users
```bash
curl http://localhost:3000/api/users
```

### Create Post
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"My Post","content":"Post content","authorId":1}'
```

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"secret123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"secret123"}'
```

## Web Interface

Access the web interface at:
- `http://localhost:3000/` - Login page
- `http://localhost:3000/login` - Login page
- `http://localhost:3000/register` - Registration page
- `http://localhost:3000/dashboard` - User dashboard

## Port

The server runs on port `3000` by default. You can change it by setting the `PORT` environment variable.

## Technologies Used

- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **TypeORM** - ORM for database management
- **MySQL** - Relational database
- **Redis** - In-memory data store
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-session** - Session management
- **dotenv** - Environment variable management
- **nodemon** - Auto-restart during development

## Database Schema

### Users Table
- `id` - Primary key (auto-increment)
- `name` - User name
- `email` - User email (unique)
- `password` - Hashed password (bcrypt)
- `createdAt` - Record creation timestamp
- `updatedAt` - Record update timestamp

### Posts Table
- `id` - Primary key (auto-increment)
- `title` - Post title
- `content` - Post content
- `authorId` - Foreign key to users table
- `createdAt` - Record creation timestamp
- `updatedAt` - Record update timestamp

TypeORM automatically creates tables based on entity definitions when `DB_SYNCHRONIZE=true`.


