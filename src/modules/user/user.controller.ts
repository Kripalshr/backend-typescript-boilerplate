import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import type { UserService } from './user.service';
import { sendSuccess, sendCreated, sendNoContent } from '../../lib/response';
import type { CreateUserInput, UpdateUserInput, UserPaginationQuery } from './user.validator';

export class UserController {
  constructor(private readonly userService: UserService) {}

  /**
   * GET /users
   */
  getAll = async (req: Request, res: Response): Promise<void> => {
    const query = req.query as unknown as UserPaginationQuery;
    const { users, meta } = await this.userService.getAllUsers(query);
    sendSuccess(res, users, 'Users retrieved successfully', StatusCodes.OK, meta);
  };

  /**
   * GET /users/:id
   */
  getById = async (req: Request, res: Response): Promise<void> => {
    const id = req.params['id'] as string;
    const user = await this.userService.getUserById(id);
    sendSuccess(res, user, 'User retrieved successfully');
  };

  /**
   * POST /users
   */
  create = async (req: Request, res: Response): Promise<void> => {
    const dto = req.body as CreateUserInput;
    const user = await this.userService.createUser(dto);
    sendCreated(res, user, 'User created successfully');
  };

  /**
   * PATCH /users/:id
   */
  update = async (req: Request, res: Response): Promise<void> => {
    const id = req.params['id'] as string;
    const dto = req.body as UpdateUserInput;
    const user = await this.userService.updateUser(id, dto);
    sendSuccess(res, user, 'User updated successfully');
  };

  /**
   * DELETE /users/:id
   */
  remove = async (req: Request, res: Response): Promise<void> => {
    const id = req.params['id'] as string;
    await this.userService.deleteUser(id);
    sendNoContent(res);
  };
}
