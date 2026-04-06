import { PrismaClient, FinancialRecord } from '@prisma/client';

const prisma = new PrismaClient();

export class FinancialRecordRepository {
  async findAll(filters: any, skip?: number, take?: number): Promise<{ records: FinancialRecord[], total: number }> {
    const where: any = { deletedAt: null };
    if (filters.date) {
      // Assuming naive match or parsing could go here
      where.date = new Date(filters.date as string);
    }
    if (filters.categoryId) where.categoryId = filters.categoryId;
    if (filters.type) where.type = filters.type;

    const [records, total] = await Promise.all([
      prisma.financialRecord.findMany({
        where,
        include: { category: true },
        skip: skip || 0,
        take: take || 20,
        orderBy: { date: 'desc' }
      }),
      prisma.financialRecord.count({ where })
    ]);
    return { records, total };
  }

  async findById(id: string): Promise<FinancialRecord | null> {
    return prisma.financialRecord.findFirst({
      where: { id, deletedAt: null },
      include: { category: true }
    });
  }

  async create(data: any): Promise<FinancialRecord> {
    return prisma.financialRecord.create({ data });
  }

  async update(id: string, data: any): Promise<FinancialRecord> {
    return prisma.financialRecord.update({ where: { id }, data });
  }

  async softDelete(id: string, deletedById: number): Promise<FinancialRecord> {
    return prisma.financialRecord.update({
      where: { id },
      data: { deletedAt: new Date(), deletedById },
    });
  }
}
