import { Router, RequestHandler } from 'express';
import { UserController } from '../controllers/user.controller';
import permission from '../middlewares/permission.middleware';
import { Permission } from '@prisma/client';
import { registry } from '../docs/swagger';
import { z } from 'zod';

const router = Router();
const userController = new UserController();
import authentication from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';
import { validator } from '../middlewares/validator.middleware';
import { ValidationSource } from '../helpers/validator';

registry.registerPath({
    method: 'get',
    path: '/users',
    summary: 'Get all users',
    description: 'Retrieve a list of all users.',
    tags: ['Users'],
    security: [{ apiKey: [], bearerAuth: [] }],
    responses: {
        200: { description: 'Success' },
    },
});

registry.registerPath({
    method: 'get',
    path: '/users/{id}',
    summary: 'Get user by ID',
    description: 'Retrieve a specific user by their ID.',
    tags: ['Users'],
    security: [{ apiKey: [], bearerAuth: [] }],
    request: {
        params: z.object({
            id: z.string().openapi({ description: 'User ID' }),
        }),
    },
    responses: {
        200: { description: 'Success' },
        404: { description: 'User not found' },
    },
});

const CreateUserSchema = z.object({
    name: z.string().openapi({ description: 'User full name', example: 'John Doe' }),
    email: z.string().email().openapi({ description: 'User email address', example: 'john@example.com' }),
    password: z.string().min(6).openapi({ description: 'User password', example: 'securepassword123' }),
    status: z.boolean().optional().openapi({ description: 'Account status (active/inactive)', example: true }),
    roles: z.array(z.string()).optional().openapi({ description: 'Array of role codes (e.g. USER, ADMIN)', example: ['USER'] }),
});

const UpdateUserSchema = CreateUserSchema.partial();

registry.registerPath({
    method: 'post',
    path: '/users',
    summary: 'Create a new user',
    description: 'Create a new user in the system.',
    tags: ['Users'],
    security: [{ apiKey: [], bearerAuth: [] }],
    request: {
        body: {
            content: { 'application/json': { schema: CreateUserSchema } }
        }
    },
    responses: {
        201: { description: 'User created' },
        400: { description: 'Bad request' },
    },
});

registry.registerPath({
    method: 'put',
    path: '/users/{id}',
    summary: 'Update a user',
    description: 'Update properties of an existing user.',
    tags: ['Users'],
    security: [{ apiKey: [], bearerAuth: [] }],
    request: {
        params: z.object({
            id: z.string().openapi({ description: 'User ID' }),
        }),
        body: {
            content: { 'application/json': { schema: UpdateUserSchema } }
        }
    },
    responses: {
        200: { description: 'User updated' },
        400: { description: 'Bad request' },
    },
});

registry.registerPath({
    method: 'delete',
    path: '/users/{id}',
    summary: 'Delete a user',
    description: 'Delete a user from the system.',
    tags: ['Users'],
    security: [{ apiKey: [], bearerAuth: [] }],
    request: {
        params: z.object({
            id: z.string().openapi({ description: 'User ID' }),
        }),
    },
    responses: {
        200: { description: 'User deleted' },
        500: { description: 'Server error' },
    },
});

router.use(permission(Permission.GENERAL) as RequestHandler);

router.get('/', authentication, requireRole(['ADMIN']), userController.getAll as RequestHandler);
router.get('/:id', authentication, requireRole(['ADMIN']), userController.getById as RequestHandler);
router.post('/', authentication, requireRole(['ADMIN']), validator(CreateUserSchema, ValidationSource.BODY), userController.create as RequestHandler);
router.put('/:id', authentication, requireRole(['ADMIN']), validator(UpdateUserSchema, ValidationSource.BODY), userController.update as RequestHandler);
router.delete('/:id', authentication, requireRole(['ADMIN']), userController.delete as RequestHandler);

export default router;
