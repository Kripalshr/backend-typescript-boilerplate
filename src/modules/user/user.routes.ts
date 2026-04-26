import { Router } from 'express';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { PrismaUserRepository } from './user.repository.prisma';
import { prisma } from '../../lib/prisma';
import { validate, validateParams } from '../../middlewares/validate.middleware';
import {
  createUserSchema,
  updateUserSchema,
  userIdParamSchema,
  userPaginationSchema,
} from './user.validator';

const router = Router();

// ── Dependency wiring ─────────────────────────────────────────────────────────
// To switch to the in-memory implementation (e.g. for tests), swap:
//   new PrismaUserRepository(prisma)  →  new UserRepository()
const userRepository = new PrismaUserRepository(prisma);
const userService = new UserService(userRepository);
const userController = new UserController(userService);

/**
 * @route   GET /api/v1/users
 * @desc    Get all users with pagination
 * @access  Public
 */
router.get('/', validate(userPaginationSchema, 'query'), userController.getAll);

/**
 * @route   GET /api/v1/users/:id
 * @desc    Get user by ID
 * @access  Public
 */
router.get('/:id', validateParams(userIdParamSchema), userController.getById);

/**
 * @route   POST /api/v1/users
 * @desc    Create a new user
 * @access  Public
 */
router.post('/', validate(createUserSchema), userController.create);

/**
 * @route   PATCH /api/v1/users/:id
 * @desc    Update a user
 * @access  Public
 */
router.patch(
  '/:id',
  validateParams(userIdParamSchema),
  validate(updateUserSchema),
  userController.update,
);

/**
 * @route   DELETE /api/v1/users/:id
 * @desc    Delete a user
 * @access  Public
 */
router.delete('/:id', validateParams(userIdParamSchema), userController.remove);

export default router;
