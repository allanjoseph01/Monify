import { Response, NextFunction } from 'express';
import schema from './schema';
import { validator } from '../../middlewares/validator.middleware';
import { ValidationSource } from '../../helpers/validator';
import { asyncHandler } from '../../core/async-handler';
import { PublicRequest } from '../../types/app-requests';
import { ForbiddenError } from '../../core/api-error';
import { Header } from '../../core/utils';
import ApiKeyRepo from '../../database/repositories/api-key.repo';
import { Permission } from '@prisma/client';

export const apiKeyMiddleware = [
    validator(schema.apiKey, ValidationSource.HEADER),

    asyncHandler<PublicRequest>(
        async (req: PublicRequest, _res: Response, next: NextFunction) => {
            const key = req.headers[Header.API_KEY]?.toString();

            if (!key) throw new ForbiddenError('Missing API Key');

            if (process.env.X_API_KEY && key === process.env.X_API_KEY) {
                req.apiKey = {
                    id: 0,
                    key: key,
                    version: 1,
                    permissions: [Permission.GENERAL],
                    comments: ['Dev bypass'],
                    status: true,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                };
                return next();
            }

            const apiKey = await ApiKeyRepo.findByKey(key);

            if (!apiKey) throw new ForbiddenError('Invalid API Key');

            req.apiKey = apiKey;

            next();
        },
    ),
];
