import type { PrismaClient } from '../../generated/prisma/client';
import type { IUserRepository } from './user.repository.interface';
import type { User, CreateUserDto, UpdateUserDto } from './user.model';
import type { PaginationQuery } from '../../types/api.types';

/**
 * Prisma implementation of IUserRepository.
 * Injected via the routes file — swap with UserRepository (in-memory) for tests.
 */
export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly db: PrismaClient) {}

  async findAll(pagination: PaginationQuery): Promise<{ users: User[]; total: number }> {
    const page = pagination.page ?? 1;
    const limit = pagination.limit ?? 10;
    const sortBy = (pagination.sortBy ?? 'createdAt') as keyof User;
    const sortOrder = pagination.sortOrder ?? 'desc';

    const [users, total] = await this.db.$transaction([
      this.db.user.findMany({
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
      }),
      this.db.user.count(),
    ]);

    return { users: users as User[], total };
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.db.user.findUnique({ where: { id } });
    return user as User | null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.db.user.findUnique({ where: { email } });
    return user as User | null;
  }

  async create(dto: CreateUserDto): Promise<User> {
    const user = await this.db.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        role: dto.role ?? 'user',
      },
    });
    return user as User;
  }

  async update(id: string, dto: UpdateUserDto): Promise<User | null> {
    try {
      const user = await this.db.user.update({
        where: { id },
        data: {
          ...(dto.name && { name: dto.name }),
          ...(dto.email && { email: dto.email }),
          ...(dto.role && { role: dto.role }),
          ...(dto.isActive !== undefined && { isActive: dto.isActive }),
        },
      });
      return user as User;
    } catch {
      // P2025: Record not found
      return null;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.db.user.delete({ where: { id } });
      return true;
    } catch {
      return false;
    }
  }
}
