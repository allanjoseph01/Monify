import { Router, RequestHandler } from 'express';

import healthRoutes from './health/index.js';
import { apiKeyMiddleware } from './auth/api-key.js';
import permission from '../middlewares/permission.middleware.js';
import authRoutes from './auth';
import userRoutes from './users.routes';
import financialRecordRoutes from './financial-records.routes';
import categoryRoutes from './categories.routes';
import dashboardRoutes from './dashboard.routes';
import aiRoutes from './ai.routes';
import { Permission } from '@prisma/client';

const router = Router();

router.use('/health', healthRoutes);

router.use(apiKeyMiddleware);

router.use(permission(Permission.GENERAL) as RequestHandler);

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/records', financialRecordRoutes);
router.use('/categories', categoryRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/ai', aiRoutes);

export default router;
