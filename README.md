# MeetDraw

<div align="center">

**A Real-time Collaborative Whiteboard Application**

*Draw together, create together. A full-stack collaborative drawing platform built with modern web technologies.*

[Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Project Structure](#-project-structure) • [Deployment](#-deployment)

</div>

---

## 🎬 Demo

<div align="center">

[![MeetDraw Demo Video](https://drive.google.com/thumbnail?id=1uwfgeIWJdDHMCxktbrbDZeKirTgm3k2E&sz=w1280)](https://drive.google.com/file/d/1uwfgeIWJdDHMCxktbrbDZeKirTgm3k2E/view)

*Click the thumbnail to watch the demo video*

</div>

---

## 🎨 Features

- **Real-time Collaborative Drawing** - Draw simultaneously with multiple users in real-time using WebSocket connections
- **Live Chat** - Built-in chat system for team communication while drawing
- **User Authentication** - Secure JWT-based authentication with password hashing using bcrypt
- **Room-based Collaboration** - Create and join rooms with unique join codes for easy collaboration
- **Persistent Storage** - All drawings and chat messages stored securely in PostgreSQL
- **Responsive Design** - Modern, responsive UI built with Next.js and Tailwind CSS
- **Real-time Synchronization** - Instant synchronization of drawing strokes and chat messages across all participants

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 with React 19
- **Styling**: Tailwind CSS + PostCSS
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Icons**: Lucide React, React Icons
- **Theme Support**: Next Themes

### Backend
- **API Server**: Express.js 5
- **WebSocket Server**: ws (Node.js WebSocket library)
- **Runtime**: Node.js (v20+)
- **Language**: TypeScript

### Database
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Migration**: Prisma Migrate

### DevOps & Tooling
- **Monorepo**: Turborepo
- **Package Manager**: pnpm
- **Containerization**: Docker & Docker Compose
- **Linting**: ESLint
- **Code Formatting**: Prettier
- **Build Tool**: TypeScript Compiler

---

## 📁 Project Structure

```
meetdraw/
├── apps/
│   ├── http-server/              # Express.js REST API server
│   │   ├── src/
│   │   │   ├── controllers/      # Request handlers (auth, room, content)
│   │   │   ├── routes/           # API route definitions
│   │   │   ├── middlewares/      # Express middlewares (authentication)
│   │   │   └── index.ts          # Server entry point
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── ws-server/                # WebSocket server for real-time sync
│   │   ├── src/
│   │   │   └── index.ts          # WebSocket server entry point
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── web/                      # Next.js frontend application
│       ├── app/
│       │   ├── (auth)/           # Auth pages (signin, signup)
│       │   ├── canvas/           # Drawing canvas pages
│       │   ├── create-room/      # Room creation page
│       │   ├── home/             # Home landing page
│       │   └── layout.tsx        # Root layout
│       ├── components/           # React components
│       │   ├── auth/             # Auth forms
│       │   ├── canvas/           # Drawing canvas components
│       │   ├── room/             # Room-related components
│       │   └── home/             # Home page components
│       ├── actions/              # Server actions
│       ├── hooks/                # Custom React hooks
│       ├── lib/                  # Utilities and helpers
│       ├── types/                # TypeScript type definitions
│       ├── package.json
│       └── tsconfig.json
├── packages/
│   ├── common/                   # Shared types and schemas
│   │   └── types.ts              # Common type definitions
│   ├── db/                       # Prisma database setup
│   │   ├── prisma/
│   │   │   └── schema.prisma     # Database schema
│   │   ├── index.ts              # Prisma client export
│   │   └── package.json
│   ├── eslint-config/            # Shared ESLint configuration
│   ├── typescript-config/        # Shared TypeScript configuration
│   └── ui/                       # Shared UI component library
├── docker/                       # Docker configuration files
├── package.json                  # Root package.json (pnpm workspace)
├── pnpm-workspace.yaml          # pnpm workspace configuration
├── turbo.json                    # Turborepo configuration
└── tsconfig.json                # Root TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v20 or higher
- **pnpm**: v10.4.1 (recommended)
- **PostgreSQL**: v12 or higher
- **Docker & Docker Compose** (for containerized deployment)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd meetdraw
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Setup environment variables**

Create `.env` files in the following directories:

**apps/http-server/.env**
```env
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/meetdraw
JWT_SECRET=your-secret-key-here
SALTROUNDS=10
FRONTEND_ORIGIN=http://localhost:3000
```

**apps/ws-server/.env**
```env
PORT=8080
DATABASE_URL=postgresql://user:password@localhost:5432/meetdraw
JWT_SECRET=your-secret-key-here
```

**apps/web/.env.local**
```env
NEXT_PUBLIC_HTTP_URL=http://localhost:3001/api/v1
NEXT_PUBLIC_WS_URL=ws://localhost:8080
```

**packages/db/.env**
```env
DATABASE_URL=postgresql://user:password@localhost:5432/meetdraw
```

4. **Setup the database**
```bash
pnpm run db:generate
cd packages/db
pnpx prisma migrate dev
cd ../..
```

5. **Start development servers**
```bash
pnpm dev
```

This will start all apps in development mode with hot-reload enabled.

---

## 📜 Available Scripts

### Root-level scripts
```bash
# Start all apps in development mode
pnpm dev

# Build all apps for production
pnpm build

# Start all apps in production mode
pnpm start

# Lint all packages
pnpm lint

# Format code with Prettier
pnpm format

# Generate Prisma client
pnpm db:generate

# HTTP server only
pnpm start:http        # Start HTTP server
pnpm build:http        # Build HTTP server

# WebSocket server only
pnpm start:ws          # Start WebSocket server
pnpm build:ws          # Build WebSocket server

# Frontend only
pnpm start:web         # Start frontend
pnpm build:web         # Build frontend
```

### HTTP Server (apps/http-server/)
```bash
pnpm dev               # Start with nodemon
pnpm build            # Build TypeScript
pnpm start            # Start built server
```

### Web App (apps/web/)
```bash
pnpm dev              # Start Next.js dev server with Turbopack
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm lint:fix         # Fix ESLint issues
pnpm typecheck        # TypeScript type checking
```

---

## 🔗 API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - Create new user account
- `POST /api/v1/auth/signin` - Login and get JWT token

### Rooms
- `POST /api/v1/room/create` - Create a new drawing room
- `GET /api/v1/room/:roomId` - Get room details
- `POST /api/v1/room/join` - Join existing room with code
- `GET /api/v1/room/:roomId/participants` - Get room participants

### Content/Drawing
- `POST /api/v1/content/save` - Save drawing content
- `GET /api/v1/content/:roomId` - Get drawing content for room
- `POST /api/v1/content/stroke` - Save individual drawing stroke

---

## 🗄️ Database Schema

### User
- `id` - UUID primary key
- `username` - Unique username
- `password` - Hashed password via bcrypt
- `name` - Display name
- `photo` - Profile photo URL
- Relations: Joined rooms, Controlled rooms, Chat messages

### Room
- `id` - UUID primary key
- `title` - Room name
- `joinCode` - Unique code for joining the room
- `adminId` - User ID of room creator
- `createdAt` - Room creation timestamp
- Relations: Participants (users), Admin, Chat messages, Draw data

### Chat
- `id` - UUID primary key
- `serialNumber` - Auto-incrementing message number
- `content` - Message text
- `userId` - Message sender
- `roomId` - Room context
- `createdAt` - Message timestamp

### Draw
- Stores drawing/stroke data for persistence

---

## 🔐 Authentication

- JWT-based authentication
- Passwords hashed with bcrypt (configurable salt rounds via `SALTROUNDS`)
- JWT tokens validated on WebSocket connections and HTTP endpoints
- Secure HTTP-only cookies support via `cookie-parser`
- CORS configured for frontend origin

---

## 🐳 Deployment

### Using Docker Compose

1. **Update configuration** in `docker-compose.yml`:
   - Change PostgreSQL credentials
   - Update `JWT_SECRET` and other secrets
   - Configure domain URLs

2. **Build and deploy**
```bash
docker-compose up -d
```

3. **Services deployed**:
   - **Backend API**: Port 3001 (HTTP)
   - **Frontend**: Port 3000 (Next.js)
   - **WebSocket Server**: Port 8080
   - **PostgreSQL Database**: Internal service

### Docker Images
- **Backend**: Built from `docker/Dockerfile.backend`
- **Frontend**: Built from `docker/Dockerfile.frontend`
- **WebSocket**: Built from `docker/Dockerfile.ws`

### Environment Variables for Production

Update these in `docker-compose.yml` or use environment files:

```env
# Database
DATABASE_URL=postgresql://user:password@postgres:5432/meetdraw

# Security
JWT_SECRET=generate-secure-random-string
SALTROUNDS=10

# Ports
PORT=3001
WS_PORT=8080

# URLs
FRONTEND_ORIGIN=https://yourdomain.com
NEXT_PUBLIC_HTTP_URL=https://api.yourdomain.com/api/v1
NEXT_PUBLIC_WS_URL=wss://ws.yourdomain.com
```

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                      Frontend (Next.js)                 │
│              (React, Redux, Tailwind CSS)               │
└────────────┬────────────────────┬──────────────────────┘
             │                    │
        HTTP │                    │ WebSocket
             │                    │
    ┌────────▼────────┐  ┌───────▼────────┐
    │  HTTP Server    │  │  WebSocket     │
    │  (Express.js)   │  │  Server        │
    └────────┬────────┘  └────────┬──────┘
             │                    │
             └────────┬───────────┘
                      │
            ┌─────────▼──────────┐
            │  PostgreSQL DB     │
            │  (Prisma ORM)      │
            └────────────────────┘
```

---

## 🧪 Development Workflow

1. **Monorepo Setup**: Uses Turborepo for efficient builds and caching
2. **Workspace Dependencies**: Packages are shared using pnpm workspaces
3. **Type Safety**: Full TypeScript support across all packages
4. **Shared Configuration**: ESLint and TypeScript configs defined once, used everywhere
5. **Hot Module Replacement**: Next.js and Express support live reloading

---

## 📦 Workspace Packages

### @workspace/common
- Shared TypeScript types
- WebSocket message schemas
- Common utilities

### @workspace/db
- Prisma client and migrations
- Database schema definitions
- Connection management

### @workspace/eslint-config
- Base ESLint configuration
- Next.js specific rules
- React best practices

### @workspace/typescript-config
- Base TypeScript configuration
- Backend-specific configurations
- Next.js optimized configs

### @workspace/ui
- Shared UI component library
- Tailwind configuration
- Reusable component utilities

---

## 🎓 Learning Outcomes

This project demonstrates proficiency in:
- ✅ Building full-stack TypeScript applications
- ✅ Monorepo architecture with Turborepo and pnpm
- ✅ Real-time communication using WebSockets
- ✅ Database design and Prisma ORM
- ✅ REST API design with Express.js
- ✅ Modern frontend development with Next.js and React
- ✅ Docker containerization and deployment
- ✅ Authentication and security best practices
- ✅ State management with Redux
- ✅ Real-time synchronization in collaborative apps

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

### Code Standards
- Run `pnpm format` to format code
- Run `pnpm lint` to check for linting issues
- Run `pnpm typecheck` to ensure type safety

---

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

## 📧 Contact

For questions or feedback, please reach out or open an issue in the repository.

---

**Built with ❤️ as a learning project exploring modern full-stack web development**