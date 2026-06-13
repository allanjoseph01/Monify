import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class DashboardService {
  async getSummary(userId: number, startDate?: Date, endDate?: Date) {
    const whereClause: any = { deletedAt: null, createdById: userId };
    if (startDate && endDate) {
      whereClause.date = { gte: startDate, lte: endDate };
    }

    const records = await prisma.financialRecord.findMany({
      where: whereClause,
    });

    let totalIncome = 0;
    let totalExpense = 0;

    records.forEach((record: any) => {
      const amount = parseFloat(record.amount.toString());
      if (record.type === 'INCOME') totalIncome += amount;
      if (record.type === 'EXPENSE') totalExpense += amount;
    });

    return {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
      recentActivity: records.slice(0, 10)
    };
  }

  async getCategoryTotals(userId: number) {
    const categories = await prisma.category.findMany({
      include: {
        records: {
          where: { type: 'EXPENSE', deletedAt: null, createdById: userId },
        },
      },
      where: { deletedAt: null },
    });

    return categories
      .map((cat) => ({
        categoryId: cat.id,
        categoryName: cat.name,
        color: cat.color,
        icon: cat.icon,
        total: cat.records.reduce((sum, r) => sum + parseFloat(r.amount.toString()), 0),
      }))
      .filter((cat) => cat.total > 0);
  }

  async getMonthlyTrends(userId: number) {
    const records = await prisma.financialRecord.findMany({
      where: { deletedAt: null, createdById: userId },
      orderBy: { date: 'asc' },
    });

    const trends: Record<string, { income: number; expense: number }> = {};

    records.forEach((record) => {
      const monthYear = `${record.date.getFullYear()}-${(record.date.getMonth() + 1).toString().padStart(2, '0')}`;
      if (!trends[monthYear]) trends[monthYear] = { income: 0, expense: 0 };

      const amount = parseFloat(record.amount.toString());
      if (record.type === 'INCOME') trends[monthYear].income += amount;
      if (record.type === 'EXPENSE') trends[monthYear].expense += amount;
    });

    return Object.entries(trends).map(([month, data]) => ({ month, ...data }));
  }

  async getTopCategories(userId: number, limit: number = 5) {
    const categories = await prisma.category.findMany({
      include: {
        records: {
          where: { type: 'EXPENSE', deletedAt: null, createdById: userId },
        },
      },
      where: { deletedAt: null },
    });

    const result = categories
      .map((cat) => ({
        categoryId: cat.id,
        categoryName: cat.name,
        color: cat.color,
        icon: cat.icon,
        total: cat.records.reduce((sum, r) => sum + parseFloat(r.amount.toString()), 0),
      }))
      .filter((cat) => cat.total > 0)
      .sort((a, b) => b.total - a.total)
      .slice(0, limit);

    return result;
  }
}
