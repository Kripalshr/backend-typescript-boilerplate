# Express.js + TypeScript Boilerplate 🚀

A production-ready, highly modular Express.js boilerplate built with TypeScript, Prisma, and Clean Architecture principles. Designed for scalability, maintainability, and developer productivity.

## ✨ Features

- **Architecture**: Modular structure with Repository pattern and Service layer.
- **ORM**: [Prisma](https://www.prisma.io/) v7 with custom output path and multi-database support.
- **Validation**: Strict request validation using [Zod](https://zod.dev/).
- **Logging**: Robust logging with [Winston](https://github.com/winstonjs/winston) and [Morgan](https://github.com/expressjs/morgan).
- **Security**: [Helmet](https://helmetjs.github.io/) for secure headers and [CORS](https://github.com/expressjs/cors) configuration.
- **Error Handling**: Centralized global error handling with custom `AppError` classes.
- **Tooling**: ESLint, Prettier, and `ts-node-dev` for a seamless developer experience.

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd express-boilerplate
npm install
```

### 2. Environment Setup
Create a `.env` file from the template:
```bash
cp .env.example .env
```
Update the `DATABASE_URL` in `.env` with your PostgreSQL credentials.

### 3. Database Initialization
This project uses Sequelize-like commands for easier database management:
```bash
npm run db:create    # Initialize DB and create first migration
npm run db:seed      # Populate with initial data
```

### 4. Run the App
```bash
npm run dev          # Start development server with hot-reload
```

## 🛠 Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Starts the app in development mode with hot-reloading. |
| `npm run build` | Compiles the TypeScript code to JavaScript in the `dist` folder. |
| `npm run db:migrate`| Handles database migrations. |
| `npm run db:create` | Creates the database and runs initial migrations. |
| `npm run db:drop` | Resets the database and drops all data. |
| `npm run db:seed` | Runs the database seed script. |
| `npm run lint` | Runs ESLint to check for code quality issues. |
| `npm run format` | Formats the source code using Prettier. |

## 📁 Project Structure

```text
├── .claude/              # AI-specific documentation and playbooks
├── prisma/               # Prisma schema and migrations
├── src/
│   ├── config/           # App configuration and Env validation
│   ├── errors/           # Custom error classes
│   ├── lib/              # Core libraries (Prisma client, Logger)
│   ├── middlewares/      # Global Express middlewares
│   ├── modules/          # Feature-based modular logic (User, Health, etc.)
│   ├── routes/           # Main application router
│   ├── types/            # Shared TypeScript types
│   ├── app.ts            # Express app setup
│   └── server.ts         # Server entry point
```

## 🏗 Architecture Guide

This boilerplate follows the **Repository Pattern** to decouple the business logic from the data access layer.

1.  **Routes**: Define endpoints and apply validation middleware.
2.  **Controller**: Handle the request/response cycle.
3.  **Service**: Contain business logic and orchestrate repositories.
4.  **Repository**: Encapsulate all database operations.

For a detailed implementation guide, check the [AI Playbook](.claude/skills.md) and [Claude Guide](CLAUDE.md).

## 👤 Author

**Kripal Shrestha**

## 📄 License

This project is licensed under the [MIT License](LICENSE).
