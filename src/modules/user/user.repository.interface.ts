import type { User, CreateUserDto, UpdateUserDto } from './user.model';
import type { PaginationQuery } from '../../types/api.types';

/**
 * Repository interface for User data access.
 * Swap the implementation (in-memory → Prisma → TypeORM) without touching service layer.
 */
export interface IUserRepository {
  findAll(pagination: PaginationQuery): Promise<{ users: User[]; total: number }>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(dto: CreateUserDto): Promise<User>;
  update(id: string, dto: UpdateUserDto): Promise<User | null>;
  delete(id: string): Promise<boolean>;
}
