import type { IUserRepository } from './user.repository.interface';
import type { User, CreateUserDto, UpdateUserDto } from './user.model';
import type { PaginationQuery, PaginationMeta } from '../../types/api.types';
import { NotFoundError, ConflictError } from '../../errors/AppError';

export class UserService {
  constructor(private readonly userRepository: IUserRepository) {}

  async getAllUsers(
    pagination: PaginationQuery,
  ): Promise<{ users: User[]; meta: PaginationMeta }> {
    const page = pagination.page ?? 1;
    const limit = pagination.limit ?? 10;

    const { users, total } = await this.userRepository.findAll({ ...pagination, page, limit });
    const totalPages = Math.ceil(total / limit);

    const meta: PaginationMeta = {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    };

    return { users, meta };
  }

  async getUserById(id: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new NotFoundError('User');
    return user;
  }

  async createUser(dto: CreateUserDto): Promise<User> {
    const existing = await this.userRepository.findByEmail(dto.email);
    if (existing) throw new ConflictError(`Email '${dto.email}' is already in use`);

    return this.userRepository.create(dto);
  }

  async updateUser(id: string, dto: UpdateUserDto): Promise<User> {
    // Ensure user exists
    await this.getUserById(id);

    // If updating email, check for conflicts
    if (dto.email) {
      const existing = await this.userRepository.findByEmail(dto.email);
      if (existing && existing.id !== id) {
        throw new ConflictError(`Email '${dto.email}' is already in use`);
      }
    }

    const updated = await this.userRepository.update(id, dto);
    if (!updated) throw new NotFoundError('User');
    return updated;
  }

  async deleteUser(id: string): Promise<void> {
    // Ensure user exists before deleting
    await this.getUserById(id);
    await this.userRepository.delete(id);
  }
}
