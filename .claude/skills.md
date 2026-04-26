# Project Skills & Playbook

This document outlines the standard procedures for common development tasks in this repository. Follow these steps to ensure consistency with the established architecture.

---

## 🛠 Skill: Creating a New Module
Follow these steps to add a new domain feature (e.g., `product`, `order`).

### 1. Database Schema
- Add the new model to `prisma/schema.prisma`.
- Run `npm run db:migrate`.
- Run `npm run prisma:generate`.

### 2. Module Directory
Create `src/modules/<feature>/` and add the following files:

#### `feature.model.ts`
Define Zod schemas and TypeScript types.
- `FeatureSchema`: Base schema.
- `CreateFeatureDto`: Schema for creation.
- `UpdateFeatureDto`: Schema for updates.
- `Feature`: Type inferred from schema.

#### `feature.repository.interface.ts`
Define the `IFeatureRepository` interface to decouple the service from the database.

#### `feature.repository.prisma.ts`
Implement `IFeatureRepository` using Prisma.

#### `feature.service.ts`
Implement business logic. The service should receive the repository via constructor (DI).

#### `feature.controller.ts`
Handle HTTP requests. Call service methods and return structured responses using `lib/response.ts`.

#### `feature.validator.ts`
(Optional) Define specific Zod validation schemas if they differ from the model.

#### `feature.routes.ts`
Define Express routes. Use `validate` middleware with your Zod schemas.

### 3. Register Routes
Add the new routes to `src/routes/index.ts`:
```typescript
import featureRoutes from '../modules/feature/feature.routes';
router.use('/features', featureRoutes);
```

---

## 🔄 Skill: Updating an Existing Feature
When adding a new field or a new endpoint to an existing module:

### 1. Update Data Layer
- Update `schema.prisma` (if field change).
- Update `feature.model.ts` (Zod schemas and Types).
- Update `IFeatureRepository` and `PrismaFeatureRepository`.

### 2. Update Business Logic
- Add necessary methods to `FeatureService`.

### 3. Update Presentation Layer
- Add method to `FeatureController`.
- Update `feature.routes.ts` to include the new endpoint.
- If it's a new field in an existing request, update the validator in `feature.validator.ts` or `feature.model.ts`.

---

## 🧪 Skill: Refactoring Logic
To maintain "Clean Architecture":

### Extracting to Service
If a controller exceeds 50 lines or contains complex logic:
1. Move the logic to a new method in the corresponding Service.
2. Ensure the Service only returns data or throws `AppError`.
3. The Controller should only handle the "translation" between HTTP and the Service.

### Repository Swapping
To swap from Prisma to another DB (or In-memory):
1. Create a new implementation of `IFeatureRepository` (e.g., `MongoFeatureRepository`).
2. Update the `feature.routes.ts` to instantiate the new repository instead of the Prisma one.
3. No changes should be required in the Service or Controller.

---

## 🚨 Skill: Custom Error Handling
To add a new error type:
1. Create a new file in `src/errors/` (e.g., `ConflictError.ts`).
2. Extend the base `AppError` class.
3. Set the appropriate `http-status-codes`.
4. The global `error.middleware.ts` will automatically handle and format it.

---

## 🛡 Skill: Adding Middleware
### Global Middleware
1. Create in `src/middlewares/`.
2. Register in `src/app.ts` using `app.use()`.

### Route-Specific Middleware
1. Create in `src/middlewares/`.
2. Apply it in the specific `feature.routes.ts` file before the controller method.

---

## 📖 Best Practices Checklist
- [ ] Use `camelCase` for variables and `PascalCase` for classes/interfaces.
- [ ] Never use `any`. Always define types.
- [ ] Return consistent responses using `ApiResponse`.
- [ ] Ensure all async calls are handled (this boilerplate uses `express-async-errors`).
- [ ] Keep controllers thin and services descriptive.
