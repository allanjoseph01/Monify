import { Router, RequestHandler } from 'express';
import { AiController } from '../controllers/ai.controller';
import { registry } from '../docs/swagger';
import { z } from 'zod';
import authentication from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';
import { RoleCode } from '@prisma/client';

const router = Router();
const controller = new AiController();

registry.registerPath({
  method: 'get',
  path: '/ai/anomalies',
  summary: 'Detect anomalous transactions for the authenticated user',
  tags: ['AI'],
  security: [{ bearerAuth: [] }],
  responses: {
    200: { description: 'Anomaly detection completed' },
  },
});

registry.registerPath({
  method: 'get',
  path: '/ai/forecast',
  summary: "Forecast next month's spending by category",
  tags: ['AI'],
  security: [{ bearerAuth: [] }],
  responses: {
    200: { description: 'Spending forecast generated' },
  },
});

registry.registerPath({
  method: 'post',
  path: '/ai/suggest-category',
  summary: 'Suggest categories for a transaction description',
  tags: ['AI'],
  security: [{ bearerAuth: [] }],
  request: {
    body: {
      content: {
        'application/json': {
          schema: z.object({
            description: z.string().openapi({ example: 'Grocery shopping at Walmart' }),
          }),
        },
      },
    },
  },
  responses: {
    200: { description: 'Category suggestions generated' },
  },
});

registry.registerPath({
  method: 'get',
  path: '/ai/health-score',
  summary: 'Get financial health score for the authenticated user',
  tags: ['AI'],
  security: [{ bearerAuth: [] }],
  responses: {
    200: { description: 'Financial health score calculated' },
  },
});

router.get('/anomalies', authentication, requireRole([RoleCode.ADMIN, RoleCode.USER]), controller.getAnomalies as RequestHandler);
router.get('/forecast', authentication, requireRole([RoleCode.ADMIN, RoleCode.USER]), controller.getForecast as RequestHandler);
router.post('/suggest-category', authentication, requireRole([RoleCode.ADMIN, RoleCode.USER]), controller.suggestCategory as RequestHandler);
router.get('/health-score', authentication, requireRole([RoleCode.ADMIN, RoleCode.USER]), controller.getHealthScore as RequestHandler);

export default router;
