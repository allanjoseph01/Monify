import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class DashboardService {
  async getSummary(startDate?: Date, endDate?: Date) {
    const whereClause: any = { deletedAt: null };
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

  async getCategoryTotals() {
    const rawTotals = await prisma.financialRecord.groupBy({
      by: ['categoryId', 'type'],
      _sum: {
        amount: true,
      },
      where: { deletedAt: null }
    });
    return rawTotals;
  }

  async getMonthlyTrends() {
    const records = await prisma.financialRecord.findMany({
      where: { deletedAt: null },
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

  async getTopCategories(limit: number = 5) {
    const categories = await prisma.category.findMany({
      include: {
        records: {
          where: { type: 'EXPENSE', deletedAt: null },
        },
      },
      where: { deletedAt: null },
    });

    const result = categories
      .map((cat) => ({
        name: cat.name,
        totalSpent: cat.records.reduce((sum, r) => sum + parseFloat(r.amount.toString()), 0),
      }))
      .filter((cat) => cat.totalSpent > 0)
      .sort((a, b) => b.totalSpent - a.totalSpent)
      .slice(0, limit);

    return result;
  }
}
