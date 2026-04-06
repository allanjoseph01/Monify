import { Header } from './../../core/utils';
import { ZodAuthBearer, ZodCookies } from './../../helpers/validator';
import z from 'zod';
import { RoleCode } from '@prisma/client';
import { registry } from '../../docs/swagger';

const apiKey = z.object({
    [Header.API_KEY]: z.string(),
});

const auth = z
    .object({
        headers: z.object({
            authorization: ZodAuthBearer.optional(),
        }),
        cookies: ZodCookies.optional(),
    })
    .refine(
        (data) => {
            return (
                Boolean(data.headers.authorization) ||
                Boolean(data.cookies?.accessToken)
            );
        },
        {
            message:
                'Token is required either in Authorization header or in cookies',
            // path: ['headers', 'authorization'],
        },
    );

const signup = z.object({
    name: z.string().min(3).openapi({
        description: 'User full name',
        example: 'John Doe',
    }),
    email: z.string().email().openapi({
        description: 'Unique email address',
        example: 'john@example.com',
    }),
    password: z.string().min(6).openapi({
        description: 'Secure password (min 6 characters)',
        example: 'strongPassword123',
    }),
    role: z
        .enum([RoleCode.USER, RoleCode.ADMIN, RoleCode.ANALYST, RoleCode.VIEWER])
        .optional()
        .default(RoleCode.USER)
        .openapi({
            description: 'User role in the system. Defaults to USER.',
            example: RoleCode.ADMIN,
            enum: Object.values(RoleCode),
        }),
});

const signin = z.object({
    email: z.string().email().openapi({
        description: 'Registered user email',
        example: 'john@example.com',
    }),
    password: z.string().min(6).openapi({
        description: 'User password',
        example: 'password123',
    }),
});

const refreshToken = z
    .object({
        body: z
            .object({
                refreshToken: z.string().min(1).optional(),
            })
            .optional(),
        cookies: z
            .object({
                refreshToken: z.string().min(1).optional(),
            })
            .optional(),
    })
    .refine(
        (data) =>
            Boolean(data.body?.refreshToken || data.cookies?.refreshToken),
        {
            message: 'Refresh token is required either in body or in cookies.',
        },
    );

export default {
    apiKey,
    auth,
    signup,
    signin,
    refreshToken,
};

registry.register('SignupSchema', signup);
registry.register('SigninSchema', signin);