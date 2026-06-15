import { PrismaClient, FinancialRecord } from '@prisma/client';

const prisma = new PrismaClient();

export class FinancialRecordRepository {
  async findAll(filters: any, userId: number, skip?: number, take?: number): Promise<{ records: FinancialRecord[], total: number }> {
    const where: any = { deletedAt: null, createdById: userId };
    
    if (filters.type && filters.type !== 'ALL') {
      where.type = filters.type;
    }
    
    if (filters.search) {
      where.description = {
        contains: filters.search,
        mode: 'insensitive',
      };
    }
    
    if (filters.startDate || filters.endDate) {
      where.date = {};
      if (filters.startDate) {
        where.date.gte = new Date(filters.startDate as string);
      }
      if (filters.endDate) {
        where.date.lte = new Date(filters.endDate as string);
      }
    } else if (filters.date) {
      where.date = new Date(filters.date as string);
    }

    if (filters.categoryId) where.categoryId = filters.categoryId;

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

  async findById(id: string, userId: number): Promise<FinancialRecord | null> {
    return prisma.financialRecord.findFirst({
      where: { id, createdById: userId, deletedAt: null },
      include: { category: true }
    });
  }

  async create(data: any): Promise<FinancialRecord> {
    if (data.date) data.date = new Date(data.date);
    return prisma.financialRecord.create({ 
      data,
      include: { 
        category: true, 
        createdBy: { select: { id: true, name: true } } 
      }
    });
  }

  async update(id: string, data: any, userId: number): Promise<FinancialRecord> {
    const record = await this.findById(id, userId);
    if (!record) throw new Error('Record not found or access denied');

    if (data.date) data.date = new Date(data.date);
    return prisma.financialRecord.update({ 
      where: { id }, 
      data,
      include: { 
        category: true, 
        createdBy: { select: { id: true, name: true } } 
      }
    });
  }

  async softDelete(id: string, deletedById: number): Promise<FinancialRecord> {
    const record = await this.findById(id, deletedById);
    if (!record) throw new Error('Record not found or access denied');

    return prisma.financialRecord.update({
      where: { id },
      data: { deletedAt: new Date(), deletedById },
    });
  }
}
