# MERN Stack + tRPC Monorepo

A complete, production-ready MERN stack monorepo with end-to-end type safety using tRPC, built with modern tools and best practices.

## 🚀 Features

### Core Stack

- **Frontend**: React 18 + Vite + TypeScript
- **Backend**: Express.js + Node.js + TypeScript
- **Database**: MongoDB with Mongoose ODM
- **API Layer**: tRPC for end-to-end type safety
- **Monorepo**: Turborepo + pnpm workspaces
- **Styling**: Tailwind CSS v4 + shadcn/ui components

### Advanced Features

- ✅ **Authentication**: JWT-based auth with protected routes
- ✅ **Internationalization**: react-i18next (English/Spanish)
- ✅ **Theme System**: Light/Dark/System theme switching
- ✅ **File Upload**: Multer middleware with validation
- ✅ **Logging**: Winston with daily rotation and multiple levels
- ✅ **Email Service**: Nodemailer with templates
- ✅ **State Management**: Redux Toolkit + RTK Query
- ✅ **Form Handling**: React Hook Form + Zod validation
- ✅ **Testing**: Vitest + React Testing Library + Playwright E2E
- ✅ **Docker**: Multi-stage builds with docker-compose
- ✅ **Type Safety**: End-to-end TypeScript with tRPC

## 📁 Project Structure

```
project-root/
├── apps/
│   ├── web/                    # React Frontend (Port 3000)
│   │   ├── src/
│   │   │   ├── components/     # Reusable UI Components
│   │   │   ├── features/       # Feature-based Organization
│   │   │   ├── hooks/          # Custom React Hooks
│   │   │   ├── lib/            # tRPC Client & i18n Setup
│   │   │   ├── locales/        # Translation Files (EN/ES)
│   │   │   ├── store/          # Redux Store & Slices
│   │   │   └── types/          # Frontend Types
│   │   ├── Dockerfile          # Multi-stage React build
│   │   └── nginx.conf          # Production nginx config
│   └── server/                 # Express Backend (Port 3002)
│       ├── src/
│       │   ├── config/         # Database & Environment Config
│       │   ├── db/models/      # Mongoose Models
│       │   ├── middleware/     # Auth, Upload, Logging
│       │   ├── services/       # Email, Logger, Business Logic
│       │   ├── trpc/           # tRPC Server Setup
│       │   └── test/           # Integration Tests
│       ├── Dockerfile          # Multi-stage Node.js build
│       └── scripts/            # Database initialization
├── packages/
│   ├── api/                    # tRPC Contract (Framework Agnostic)
│   │   └── src/routers/        # Domain-specific Routers
│   ├── config/                 # Shared Configurations
│   ├── ui/                     # shadcn/ui Component Library
│   └── utils/                  # Shared Utilities & Validation
├── tests/e2e/                  # Playwright E2E Tests
├── docker-compose.yml          # Full stack orchestration
├── turbo.json                  # Turborepo configuration
└── pnpm-workspace.yaml         # Workspace configuration
```

## 🛠️ Quick Start

### Prerequisites

- Node.js 18+
- pnpm 8+
- MongoDB (local or Atlas)

### Installation

1. **Clone and install dependencies**

   ```bash
   git clone <repository-url>
   cd mern-trpc-monorepo
   pnpm install
   ```

2. **Environment setup**

   ```bash
   # Copy environment files
   cp apps/server/.env.example apps/server/.env

   # Update MongoDB connection string in apps/server/.env
   MONGODB_URI=mongodb://localhost:27017/mern_app
   # or use MongoDB Atlas
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern_app
   ```

3. **Start development servers**

   ```bash
   # Starts both frontend and backend with hot reload
   pnpm dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3002
   - tRPC Playground: http://localhost:3002/trpc

### Default Login Credentials

- Email: `admin@example.com`
- Password: `password`

## 🧪 Testing

### Unit & Integration Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Run specific test suites
pnpm test --filter web        # Frontend tests only
pnpm test --filter server     # Backend tests only
```

### E2E Tests with Playwright

```bash
# Install Playwright browsers
pnpm exec playwright install

# Run E2E tests
pnpm test:e2e

# Run E2E tests in UI mode
pnpm test:e2e:ui

# Run specific E2E test
pnpm exec playwright test auth.spec.ts
```

## 🐳 Docker Deployment

### Development with Docker Compose

```bash
# Start all services (MongoDB, Redis, Backend, Frontend)
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Production Build

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d
```

## 🔧 Development Workflow

### Adding New Features

1. **Create tRPC procedures** in `packages/api/src/routers/`
2. **Add database models** in `apps/server/src/db/models/`
3. **Implement UI components** in `apps/web/src/components/`
4. **Add translations** in `apps/web/src/locales/`
5. **Write tests** for both frontend and backend

### Code Quality

```bash
# Lint all packages
pnpm lint

# Format code
pnpm format

# Type check
pnpm type-check

# Build all packages
pnpm build
```

## 📚 Key Technologies & Patterns

### tRPC Integration

- **End-to-end type safety** from database to UI
- **Automatic API documentation** with TypeScript
- **React Query integration** for caching and synchronization
- **Input validation** with Zod schemas

### Authentication Flow

- **JWT tokens** with secure HTTP-only cookies
- **Protected routes** with middleware
- **Role-based access control** ready
- **Password hashing** with bcrypt

### File Upload System

- **Multer middleware** with type validation
- **File size and type restrictions**
- **Secure file storage** with sanitized names
- **Image and document support**

### Internationalization

- **react-i18next** with namespace support
- **Language detection** and persistence
- **Dynamic language switching**
- **Translation key validation**

### Theme System

- **Light/Dark/System** theme support
- **CSS custom properties** for theming
- **Persistent theme selection**
- **System preference detection**

### Logging & Monitoring

- **Winston logger** with daily rotation
- **Multiple log levels** (error, warn, info, debug)
- **Structured logging** with metadata
- **Performance monitoring** helpers

## 🚀 Production Deployment

### Environment Variables

**Backend (.env)**

```env
NODE_ENV=production
PORT=3002
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=https://yourdomain.com
LOG_LEVEL=info

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM="Your App" <noreply@yourdomain.com>
```

### Deployment Checklist

- [ ] Update JWT_SECRET with secure random string
- [ ] Configure production MongoDB connection
- [ ] Set up email service (Gmail, SendGrid, etc.)
- [ ] Configure domain and SSL certificates
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy
- [ ] Set up CI/CD pipeline

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript strict mode
- Write tests for new features
- Update documentation
- Follow conventional commit messages
- Ensure all tests pass before PR

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [tRPC](https://trpc.io/) for amazing type-safe APIs
- [Turborepo](https://turbo.build/) for monorepo management
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Vite](https://vitejs.dev/) for lightning-fast development

## 📞 Support

- 📧 Email: support@yourapp.com
- 💬 Discord: [Your Discord Server]
- 📖 Documentation: [Your Docs Site]
- 🐛 Issues: [GitHub Issues](https://github.com/yourrepo/issues)

---

**Built with ❤️ using the MERN stack + tRPC**
# monorepo
