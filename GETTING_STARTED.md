# Getting Started Guide

This guide will help you set up and run the MERN Stack + tRPC monorepo project.

## 🚀 Quick Start

### 1. Prerequisites

Make sure you have the following installed:

- **Node.js 18+** (recommended: use nvm)
- **pnpm 9+** (install with: `npm install -g pnpm`)
- **MongoDB** (local installation or Docker)

### 2. Installation

```bash
# Install all dependencies
pnpm install

# Build shared packages first
pnpm build --filter=@repo/config
pnpm build --filter=@repo/utils
pnpm build --filter=@repo/api
pnpm build --filter=@repo/ui
```

### 3. Environment Setup

```bash
# Copy environment file
cp apps/server/.env apps/server/.env.local

# Edit the environment variables:
# - Set MONGODB_URI to your MongoDB connection string
# - Set JWT_SECRET to a secure random string
```

### 4. Database Setup

**Option A: Local MongoDB**

```bash
# Make sure MongoDB is running locally
mongod
```

**Option B: Docker**

```bash
# Start MongoDB and Redis with Docker Compose
docker-compose up -d mongodb
```

### 5. Start Development

```bash
# Start both frontend and backend
pnpm dev

# This will start:
# - Backend server on http://localhost:3001
# - Frontend app on http://localhost:3000
```

## 🧪 Testing the Setup

### 1. Manual Testing

1. Open http://localhost:3000 in your browser
2. You should see the login page
3. Try logging in with:
   - Email: `admin@example.com`
   - Password: `password`
4. You should be redirected to the dashboard

### 2. Run Tests

```bash
# Unit tests
pnpm test

# E2E tests (requires dev servers to be running)
pnpm test:e2e
```

## 📁 Key Files to Understand

### tRPC Contract (`packages/api/`)

- `src/routers/` - Domain-specific API routes
- `src/root.ts` - Main router combining all routes

### Frontend (`apps/web/`)

- `src/lib/trpc/` - tRPC client setup
- `src/store/` - Redux store and slices
- `src/features/` - Feature-based components

### Backend (`apps/server/`)

- `src/trpc/` - tRPC server setup
- `src/db/models/` - Mongoose models
- `src/middleware/` - Express middleware

## 🔧 Development Workflow

### Adding a New Feature

1. **Define API contract** in `packages/api/src/routers/`
2. **Implement backend logic** in `apps/server/src/`
3. **Create frontend components** in `apps/web/src/features/`
4. **Add tests** for both frontend and backend

### Adding a New Package

1. Create new directory in `packages/`
2. Add `package.json` with proper exports
3. Update `pnpm-workspace.yaml` if needed
4. Add to Turborepo pipeline in `turbo.json`

## 🚨 Troubleshooting

### Common Issues

**1. "Module not found" errors**

```bash
# Clean and rebuild
pnpm clean
pnpm build
```

**2. MongoDB connection issues**

- Check if MongoDB is running
- Verify MONGODB_URI in `.env`
- Check firewall settings

**3. Port conflicts**

- Frontend: Change port in `apps/web/vite.config.ts`
- Backend: Change PORT in `apps/server/.env`

**4. TypeScript errors**

```bash
# Check types across monorepo
pnpm type-check
```

### Development Tips

1. **Use Turbo for faster builds**

   ```bash
   # Only build changed packages
   pnpm build --filter=[HEAD^1]
   ```

2. **Debug tRPC calls**

   - Open React Query DevTools in browser
   - Check Network tab for `/trpc` requests

3. **Hot reloading issues**
   - Restart dev servers if changes aren't reflected
   - Check file watchers aren't hitting limits

## 📚 Next Steps

1. **Customize the UI** - Modify shadcn/ui components in `packages/ui/`
2. **Add more API routes** - Extend tRPC routers in `packages/api/`
3. **Implement authentication** - Add JWT middleware and protected routes
4. **Add database migrations** - Create migration scripts in `apps/server/migrations/`
5. **Set up CI/CD** - Add GitHub Actions or similar for automated testing

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/my-feature`
2. Make changes and add tests
3. Run tests: `pnpm test`
4. Build project: `pnpm build`
5. Commit and push changes
6. Create pull request

## 📖 Additional Resources

- [tRPC Documentation](https://trpc.io/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [shadcn/ui Components](https://ui.shadcn.com/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Redux Toolkit](https://redux-toolkit.js.org/)

Happy coding! 🎉
