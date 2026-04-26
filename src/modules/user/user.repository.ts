import { v4 as uuidv4 } from 'uuid';
import type { IUserRepository } from './user.repository.interface';
import type { User, CreateUserDto, UpdateUserDto } from './user.model';
import type { PaginationQuery } from '../../types/api.types';

/**
 * In-memory implementation of IUserRepository.
 * Replace with a Prisma/TypeORM implementation in production.
 */
export class UserRepository implements IUserRepository {
  private readonly store: Map<string, User> = new Map();

  async findAll(pagination: PaginationQuery): Promise<{ users: User[]; total: number }> {
    const allUsers = Array.from(this.store.values());
    const total = allUsers.length;

    const page = pagination.page ?? 1;
    const limit = pagination.limit ?? 10;
    const sortBy = (pagination.sortBy ?? 'createdAt') as keyof User;
    const sortOrder = pagination.sortOrder ?? 'desc';

    const sorted = [...allUsers].sort((a, b) => {
      const aVal = String(a[sortBy]);
      const bVal = String(b[sortBy]);
      return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });

    const start = (page - 1) * limit;
    const users = sorted.slice(start, start + limit);

    return { users, total };
  }

  async findById(id: string): Promise<User | null> {
    return this.store.get(id) ?? null;
  }

  async findByEmail(email: string): Promise<User | null> {
    for (const user of this.store.values()) {
      if (user.email === email) return user;
    }
    return null;
  }

  async create(dto: CreateUserDto): Promise<User> {
    const now = new Date();
    const user: User = {
      id: uuidv4(),
      name: dto.name,
      email: dto.email,
      role: dto.role ?? 'user',
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };
    this.store.set(user.id, user);
    return user;
  }

  async update(id: string, dto: UpdateUserDto): Promise<User | null> {
    const existing = this.store.get(id);
    if (!existing) return null;

    const updated: User = {
      ...existing,
      ...dto,
      updatedAt: new Date(),
    };
    this.store.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    return this.store.delete(id);
  }
}
