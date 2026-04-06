import logger from './core/logger.js';
import express from 'express';
import cors from 'cors';
import { isProduction, originUrl } from './config.js';
import router from './routes/index.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { NotFoundError } from './core/api-error.js';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import { generateOpenAPIDocument } from './docs/swagger';
import { rateLimit } from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { createClient } from 'redis';

const redisClient = createClient({ url: process.env.REDIS_URL });
redisClient.connect().catch(console.error);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  store: new RedisStore({
    sendCommand: (...args: string[]) => redisClient.sendCommand(args),
  }),
}); process.on('uncaughtException', (e) => {
  logger.error(e);
});

export const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(
  express.urlencoded({
    limit: '10mb',
    extended: true,
    parameterLimit: 50000,
  }),
);

app.use(
  cors({
    origin: originUrl,
    optionsSuccessStatus: 200,
    credentials: true,
  }),
);
app.use(cookieParser());

app.use(helmet());

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(generateOpenAPIDocument(), {
    swaggerOptions: {
      persistAuthorization: true,
      tryItOutEnabled: true,
      displayRequestDuration: true,
    },
    customCss: '.swagger-ui .topbar { display: none }',
  })
);

app.use('/', apiLimiter, router);

app.use((_req, _res, next) => next(new NotFoundError()));
app.use(errorHandler);
