import { PrismaClient, User } from '@prisma/client';

const prisma = new PrismaClient();

export class UserRepository {
  async findAll(): Promise<User[]> {
    return prisma.user.findMany({ 
      where: { deletedAt: null },
      include: { roles: { include: { role: true } } }
    });
  }

  async findById(id: number): Promise<User | null> {
    return prisma.user.findFirst({ 
      where: { id, deletedAt: null },
      include: { roles: { include: { role: true } } }
    });
  }

  async create(data: any): Promise<User> {
    return prisma.user.create({ data });
  }

  async update(id: number, data: any): Promise<User> {
    return prisma.user.update({ where: { id }, data });
  }

  async softDelete(id: number): Promise<User> {
    return prisma.user.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
