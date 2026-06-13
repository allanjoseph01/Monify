import { Router, RequestHandler } from 'express';
import { FinancialRecordController } from '../controllers/financial-record.controller';
import { registry } from '../docs/swagger';
import { z } from 'zod';

const router = Router();
const controller = new FinancialRecordController();
import authentication from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';
import { validator } from '../middlewares/validator.middleware';
import { ValidationSource } from '../helpers/validator';

registry.registerPath({
  method: 'get',
  path: '/records',
  summary: 'Get all records',
  description: 'Retrieve a list of all financial records.',
  tags: ['Financial Records'],
  security: [{ apiKey: [], bearerAuth: [] }],
  responses: { 200: { description: 'Success' } },
});

registry.registerPath({
  method: 'get',
  path: '/records/{id}',
  summary: 'Get record by ID',
  description: 'Retrieve a specific financial record by ID.',
  tags: ['Financial Records'],
  security: [{ apiKey: [], bearerAuth: [] }],
  request: {
    params: z.object({ id: z.string().openapi({ description: 'Record ID' }) }),
  },
  responses: { 200: { description: 'Success' }, 404: { description: 'Not found' } },
});

const CreateRecordSchema = z.object({
  amount: z.number().openapi({ description: 'Transaction amount', example: 100.50 }),
  type: z.enum(['INCOME', 'EXPENSE', 'TRANSFER']).openapi({ description: 'Transaction type', example: 'EXPENSE' }),
  date: z.string().openapi({ description: 'ISO Date string', example: '2023-10-31T12:00:00Z' }),
  description: z.string().openapi({ description: 'Transaction description', example: 'Grocery shopping' }),
  categoryId: z.string().openapi({ description: 'Category ID', example: 'uuid-of-category' }),
  notes: z.string().optional().openapi({ description: 'Optional extra notes', example: 'Bought from Walmart' }),
});

const UpdateRecordSchema = CreateRecordSchema.partial();

registry.registerPath({
  method: 'post',
  path: '/records',
  summary: 'Create a record',
  description: 'Create a new financial record.',
  tags: ['Financial Records'],
  security: [{ apiKey: [], bearerAuth: [] }],
  request: {
    body: {
      content: { 'application/json': { schema: CreateRecordSchema } }
    }
  },
  responses: { 201: { description: 'Created' }, 400: { description: 'Bad request' } },
});

registry.registerPath({
  method: 'put',
  path: '/records/{id}',
  summary: 'Update a record',
  description: 'Update a specific financial record.',
  tags: ['Financial Records'],
  security: [{ apiKey: [], bearerAuth: [] }],
  request: {
    params: z.object({ id: z.string().openapi({ description: 'Record ID' }) }),
    body: {
      content: { 'application/json': { schema: UpdateRecordSchema } }
    }
  },
  responses: { 200: { description: 'Updated' }, 400: { description: 'Bad request' } },
});

registry.registerPath({
  method: 'delete',
  path: '/records/{id}',
  summary: 'Delete a record',
  description: 'Delete a specific financial record.',
  tags: ['Financial Records'],
  security: [{ apiKey: [], bearerAuth: [] }],
  request: {
    params: z.object({ id: z.string().openapi({ description: 'Record ID' }) }),
  },
  responses: { 200: { description: 'Deleted' }, 500: { description: 'Server error' } },
});

router.get('/', authentication, requireRole(['ADMIN', 'USER']), controller.getAll as RequestHandler);
router.get('/:id', authentication, requireRole(['ADMIN', 'USER']), controller.getById as RequestHandler);
router.post('/', authentication, requireRole(['ADMIN', 'USER']), validator(CreateRecordSchema, ValidationSource.BODY), controller.create as RequestHandler);
router.put('/:id', authentication, requireRole(['ADMIN', 'USER']), validator(UpdateRecordSchema, ValidationSource.BODY), controller.update as RequestHandler);
router.delete('/:id', authentication, requireRole(['ADMIN', 'USER']), controller.delete as RequestHandler);

export default router;
