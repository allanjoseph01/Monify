import { Router, RequestHandler } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { registry } from '../docs/swagger';
import { z } from 'zod';

const router = Router();
const controller = new DashboardController();
import authentication from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';

registry.registerPath({
  method: 'get',
  path: '/dashboard/summary',
  summary: 'Dashboard Summary',
  description: 'Get dashboard summary data.',
  tags: ['Dashboard'],
  security: [{ apiKey: [], bearerAuth: [] }],
  responses: { 200: { description: 'Success' } },
});

registry.registerPath({
  method: 'get',
  path: '/dashboard/category-totals',
  summary: 'Dashboard Category Totals',
  description: 'Get category totals for the dashboard.',
  tags: ['Dashboard'],
  security: [{ apiKey: [], bearerAuth: [] }],
  responses: { 200: { description: 'Success' } },
});

registry.registerPath({
  method: 'get',
  path: '/dashboard/trends',
  summary: 'Monthly Income/Expense Trends',
  description: 'Get month-by-month breakdown of income vs expenses.',
  tags: ['Dashboard'],
  security: [{ apiKey: [], bearerAuth: [] }],
  responses: { 200: { description: 'Success' } },
});

registry.registerPath({
  method: 'get',
  path: '/dashboard/top-spending',
  summary: 'Top Spending Categories',
  description: 'Get the categories where the most money is being spent.',
  tags: ['Dashboard'],
  security: [{ apiKey: [], bearerAuth: [] }],
  request: {
    query: z.object({ limit: z.string().optional().default('5') }),
  },
  responses: { 200: { description: 'Success' } },
});

router.get('/summary', authentication, requireRole(['ADMIN', 'ANALYST']), controller.getSummary as RequestHandler);
router.get('/category-totals', authentication, requireRole(['ADMIN', 'ANALYST']), controller.getCategoryTotals as RequestHandler);
router.get('/trends', authentication, requireRole(['ADMIN', 'ANALYST']), controller.getMonthlyTrends as RequestHandler);
router.get('/top-spending', authentication, requireRole(['ADMIN', 'ANALYST']), controller.getTopSpending as RequestHandler);

export default router;
