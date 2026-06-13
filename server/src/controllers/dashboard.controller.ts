import { Response } from 'express';
import { ProtectedRequest } from '../types/app-requests';
import { DashboardService } from '../services/dashboard.service';

const service = new DashboardService();

export class DashboardController {
  async getSummary(req: ProtectedRequest, res: Response) {
    try {
      const userId = req.user?.id || 1;
      const summary = await service.getSummary(userId);
      res.status(200).json({ success: true, data: summary, message: 'Dashboard summary fetched' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async getCategoryTotals(req: ProtectedRequest, res: Response) {
    try {
      const userId = req.user?.id || 1;
      const totals = await service.getCategoryTotals(userId);
      res.status(200).json({ success: true, data: totals, message: 'Category totals fetched' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async getMonthlyTrends(req: ProtectedRequest, res: Response) {
    try {
      const userId = req.user?.id || 1;
      const trends = await service.getMonthlyTrends(userId);
      res.status(200).json({ success: true, data: trends, message: 'Monthly trends fetched' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async getTopSpending(req: ProtectedRequest, res: Response) {
    try {
      const userId = req.user?.id || 1;
      const limit = parseInt(req.query.limit as string) || 5;
      const top = await service.getTopCategories(userId, limit);
      res.status(200).json({ success: true, data: top, message: 'Top categories fetched' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
