# Claude Project Guide - Express Boilerplate

This document provides a comprehensive overview of the `express-boilerplate` repository. Use this as a reference to understand the architecture, coding patterns, and development workflows.

## 🚀 Overview

A production-ready Express.js + TypeScript boilerplate designed for scalability and maintainability. It implements a modular architecture using the Repository pattern, Zod for validation, and Prisma as the ORM.

> [!TIP]
> For detailed instructions on creating, updating, and refactoring features, see the [Skills Playbook](.claude/skills.md).

## 🛠 Tech Stack

- **Core**: Express.js, TypeScript
- **Database**: Prisma (Postgres)
- **Validation**: Zod
- **Logging**: Winston & Morgan
- **Security**: Helmet, CORS
- **Error Handling**: `express-async-errors`, custom error classes
- **Tooling**: ESLint, Prettier, `ts-node-dev`

## 📁 Project Structure

```text
├── prisma/               # Prisma schema and migrations
│   └── seed.ts           # Database seeding script
├── src/
│   ├── config/           # Application configuration and environment variables
│   ├── errors/           # Custom error classes (AppError, BadRequest, etc.)
│   ├── lib/              # Library initializations (Prisma client, Logger)
│   ├── middlewares/      # Global Express middlewares
│   ├── modules/          # Domain-driven feature modules
│   │   └── user/         # Example User module
│   │       ├── user.controller.ts
│   │       ├── user.service.ts
│   │       ├── user.repository.ts
│   │       ├── user.model.ts
│   │       └── user.routes.ts
│   ├── routes/           # Main router entry point
│   ├── types/            # Global TypeScript types/interfaces
│   ├── app.ts            # Express application setup
│   └── server.ts         # HTTP server entry point
├── .env                  # Environment variables
└── package.json          # Dependencies and scripts
```

## 🏗 Architecture & Patterns

### 1. Modular Pattern
Each feature is encapsulated in `src/modules`. A module typically contains:
- **Routes**: API endpoint definitions.
- **Controller**: Request handling and response formatting.
- **Service**: Business logic and orchestration.
- **Repository**: Data access logic (abstracted behind interfaces).
- **Model**: Data structures and Zod schemas.
- **Validator**: Request validation logic.

### 2. Repository Pattern
Data access is abstracted to allow switching database providers easily.
- **Interface**: Defines the contract (`user.repository.interface.ts`).
- **Implementation**: Concrete logic (`user.repository.prisma.ts`).

### 3. Centralized Error Handling
- Use `AppError` and its subclasses for operational errors.
- The `error.middleware.ts` catches all errors and returns a consistent JSON response.
- `express-async-errors` is used to handle async errors without `try-catch` blocks in controllers.

### 4. Validation
- Use Zod schemas in `*.validator.ts` files.
- The `validate` middleware ensures requests conform to schemas before reaching controllers.

## 📝 Coding Conventions

- **Naming**:
  - Files: `feature.type.ts` (e.g., `user.service.ts`).
  - Variables/Functions: `camelCase`.
  - Classes/Interfaces: `PascalCase`.
- **Imports**: Prefer absolute paths or clear relative paths.
- **Async/Await**: Always use async/await for asynchronous operations.
- **Typing**: Avoid `any`. Define interfaces for all data structures.

## 🛠 Development Workflow

### Scripts
- `npm run dev`: Start development server with hot-reload.
- `npm run build`: Compile TypeScript to JavaScript.
- `npm run lint`: Run ESLint.
- `npm run format`: Format code with Prettier.

### Database (Prisma)
- **Prisma v7**: This project uses Prisma v7. Note that the datasource URL is configured in `prisma.config.ts`.
- `npm run db:create`: Initialize the database and create the first migration.
- `npm run db:migrate`: Run pending migrations or create a new one in dev.
- `npm run db:seed`: Seed the database with initial data.
- `npm run db:drop`: Reset the database and drop all data.
- `npm run prisma:generate`: Generate Prisma Client.
- `npm run prisma:studio`: Open Prisma GUI.

## 🔒 Security & Best Practices
- **Helmet**: Set secure HTTP headers.
- **CORS**: Configured for cross-origin requests.
- **Logging**: All requests are logged via Morgan; application logs via Winston.
- **Environment**: All secrets must be in `.env` and accessed via `src/config`.

---

*This guide is maintained for AI assistants and new developers to ensure consistency.*
