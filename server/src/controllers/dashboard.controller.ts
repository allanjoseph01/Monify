import { Request, Response } from 'express';
import { DashboardService } from '../services/dashboard.service';

const service = new DashboardService();

export class DashboardController {
  async getSummary(req: Request, res: Response) {
    try {
      const summary = await service.getSummary();
      res.status(200).json({ success: true, data: summary, message: 'Dashboard summary fetched' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async getCategoryTotals(req: Request, res: Response) {
    try {
      const totals = await service.getCategoryTotals();
      res.status(200).json({ success: true, data: totals, message: 'Category totals fetched' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async getMonthlyTrends(req: Request, res: Response) {
    try {
      const trends = await service.getMonthlyTrends();
      res.status(200).json({ success: true, data: trends, message: 'Monthly trends fetched' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async getTopSpending(req: Request, res: Response) {
    try {
      const limit = parseInt(req.query.limit as string) || 5;
      const top = await service.getTopCategories(limit);
      res.status(200).json({ success: true, data: top, message: 'Top categories fetched' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
