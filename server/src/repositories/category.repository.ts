import { PrismaClient, Category } from '@prisma/client';

const prisma = new PrismaClient();

export class CategoryRepository {
  async findAll(): Promise<Category[]> {
    return prisma.category.findMany({ where: { deletedAt: null } });
  }

  async findById(id: string): Promise<Category | null> {
    return prisma.category.findFirst({ where: { id, deletedAt: null } });
  }

  async create(data: any): Promise<Category> {
    return prisma.category.create({ data });
  }

  async update(id: string, data: any): Promise<Category> {
    return prisma.category.update({ where: { id }, data });
  }

  async softDelete(id: string): Promise<Category> {
    return prisma.category.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
