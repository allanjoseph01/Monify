import { Router, RequestHandler } from 'express';
import { CategoryController } from '../controllers/category.controller';
import { registry } from '../docs/swagger';
import { z } from 'zod';

const router = Router();
const controller = new CategoryController();
import authentication from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';
import { validator } from '../middlewares/validator.middleware';
import { ValidationSource } from '../helpers/validator';

registry.registerPath({
  method: 'get',
  path: '/categories',
  summary: 'Get all categories',
  description: 'Retrieve a list of all categories.',
  tags: ['Categories'],
  security: [{ apiKey: [], bearerAuth: [] }],
  responses: { 200: { description: 'Success' } },
});

registry.registerPath({
  method: 'get',
  path: '/categories/{id}',
  summary: 'Get category by ID',
  description: 'Retrieve a specific category by ID.',
  tags: ['Categories'],
  security: [{ apiKey: [], bearerAuth: [] }],
  request: {
    params: z.object({ id: z.string().openapi({ description: 'Category ID' }) }),
  },
  responses: { 200: { description: 'Success' }, 404: { description: 'Not found' } },
});

const CreateCategorySchema = z.object({
  name: z.string().openapi({ description: 'Name of the category', example: 'Groceries' }),
  description: z.string().optional().openapi({ description: 'Optional description', example: 'Monthly food and household items' }),
  color: z.string().optional().openapi({ description: 'Hex color code for UI', example: '#FF5733' }),
  icon: z.string().optional().openapi({ description: 'Icon identifier string', example: 'shopping-cart' }),
});

const UpdateCategorySchema = CreateCategorySchema.partial();

registry.registerPath({
  method: 'post',
  path: '/categories',
  summary: 'Create a category',
  description: 'Create a new category.',
  tags: ['Categories'],
  security: [{ apiKey: [], bearerAuth: [] }],
  request: {
    body: {
      content: { 'application/json': { schema: CreateCategorySchema } }
    }
  },
  responses: { 201: { description: 'Created' }, 400: { description: 'Bad request' } },
});

registry.registerPath({
  method: 'put',
  path: '/categories/{id}',
  summary: 'Update a category',
  description: 'Update a specific category.',
  tags: ['Categories'],
  security: [{ apiKey: [], bearerAuth: [] }],
  request: {
    params: z.object({ id: z.string().openapi({ description: 'Category ID' }) }),
    body: {
      content: { 'application/json': { schema: UpdateCategorySchema } }
    }
  },
  responses: { 200: { description: 'Updated' }, 400: { description: 'Bad request' } },
});

registry.registerPath({
  method: 'delete',
  path: '/categories/{id}',
  summary: 'Delete a category',
  description: 'Delete a specific category.',
  tags: ['Categories'],
  security: [{ apiKey: [], bearerAuth: [] }],
  request: {
    params: z.object({ id: z.string().openapi({ description: 'Category ID' }) }),
  },
  responses: { 200: { description: 'Deleted' }, 500: { description: 'Server error' } },
});

router.get('/', authentication, requireRole(['ADMIN', 'ANALYST']), controller.getAll as RequestHandler);
router.get('/:id', authentication, requireRole(['ADMIN', 'ANALYST']), controller.getById as RequestHandler);
router.post('/', authentication, requireRole(['ADMIN']), validator(CreateCategorySchema, ValidationSource.BODY), controller.create as RequestHandler);
router.put('/:id', authentication, requireRole(['ADMIN']), validator(UpdateCategorySchema, ValidationSource.BODY), controller.update as RequestHandler);
router.delete('/:id', authentication, requireRole(['ADMIN']), controller.delete as RequestHandler);

export default router;
