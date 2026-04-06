import { Router } from 'express';
import { z } from 'zod';
import { validator } from '../../middlewares/validator.middleware';
import schema from './schema';
import { asyncHandler } from '../../core/async-handler';
import UserRepo from '../../database/repositories/user.repo';
import { BadRequestError } from '../../core/api-error';
import crypto from 'crypto';
import { createTokens } from '../../core/auth-utils';
import { getUserData } from './../../core/utils';
import { SuccessResponse } from '../../core/api-response';
import { ValidationSource } from '../../helpers/validator';
import bcryptjs from 'bcryptjs';
import { RoleCode } from '@prisma/client';
import { setCookies } from '../../core/cookie-utils';
import { registry } from '../../docs/swagger';

registry.registerPath({
  method: 'post',
  path: '/auth/signup',
  summary: 'User Signup',
  description: 'Register a new user by providing name, email, password, and an optional role. Returns the user details, access token, and refresh token. Requires a valid API key in headers.',
  tags: ['Auth'],
  security: [{ apiKey: [] }],
  request: {
    body: {
      description: 'The user details and choice of role (USER, ADMIN, VIEWER, ANALYST).',
      content: {
        'application/json': {
          schema: schema.signup,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Registration successful. User created and tokens issued.',
      content: {
        'application/json': {
          schema: z.object({
            message: z.string().openapi({ example: 'Signup successful.' }),
            data: z.object({
              user: z.object({
                id: z.number().openapi({ example: 1 }),
                name: z.string().openapi({ example: 'John Doe' }),
                email: z.string().openapi({ example: 'john@example.com' }),
                roles: z.array(z.object({
                  code: z.string().openapi({ example: 'ADMIN' }),
                })),
              }),
              tokens: z.object({
                accessToken: z.string().openapi({ example: 'eyJhbGciOi...' }),
                refreshToken: z.string().openapi({ example: 'eyJhbGciOi...' }),
              }),
            }),
          }),
        },
      },
    },
    400: {
      description: 'Bad Request. User might already be registered or validation failed.',
    },
    403: {
      description: 'Forbidden. API key is missing or invalid.',
    },
    500: {
      description: 'Internal Server Error. Typically occurs if required roles have not been seeded in the database.',
    },
  },
});

const router = Router();

router.post(
  '/',
  validator(schema.signup, ValidationSource.BODY),
  asyncHandler(async (req, res) => {
    const user = await UserRepo.findByEmail(req.body.email);
    if (user) throw new BadRequestError('User already registered.');

    // Hash password
    const hashedPassword = await bcryptjs.hash(req.body.password, 12);

    const accessTokenKey = crypto.randomBytes(64).toString('hex');
    const refreshTokenKey = crypto.randomBytes(64).toString('hex');

    const { user: createdUser, keystore } = await UserRepo.create(
      {
        name: req.body.name,
        email: req.body.email,
        password: hashedPassword,
      },
      accessTokenKey,
      refreshTokenKey,
      req.body.role,
    );

    const tokens = await createTokens(
      createdUser,
      keystore.primaryKey,
      keystore.secondaryKey,
    );

    const userData = getUserData(createdUser);

    // Set cookie for browser
    setCookies(res, tokens);

    new SuccessResponse('Signup successful.', {
      user: userData,
      tokens: tokens,
    }).send(res);
  }),
);

export default router;
