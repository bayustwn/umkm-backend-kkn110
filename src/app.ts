import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { bodyLimit } from 'hono/body-limit';
import { secureHeaders } from 'hono/secure-headers';
import newsRouter from './router/newsRouter';
import umkmRouter from './router/umkmRouter';
import userRouter from './router/userRouter';
import dashboardRouter from './router/dashboardRouter';
import { errorHandler } from './middleware/errorHandler';
import { rateLimiter } from './middleware/rateLimiter';
import { env } from './utils/env';
import type { AppEnv } from './types';

export const MAX_REQUEST_SIZE_BYTES = 32 * 1024 * 1024;

const DEFAULT_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:4173',
];

function createApp() {
  const app = new Hono<AppEnv>();
  const allowedOrigins = env.CORS_ORIGINS.length > 0 ? env.CORS_ORIGINS : DEFAULT_ORIGINS;

  app.use('*', secureHeaders());
  app.use(
    '*',
    cors({
      origin: (origin) => {
        if (!origin) return origin;
        if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return origin;
        return undefined;
      },
      allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization'],
      exposeHeaders: [
        'Retry-After',
        'X-RateLimit-Limit',
        'X-RateLimit-Remaining',
        'X-RateLimit-Reset',
      ],
      maxAge: 86400,
    }),
  );
  app.use('*', rateLimiter(300, 60_000));
  app.use(
    '*',
    bodyLimit({
      maxSize: MAX_REQUEST_SIZE_BYTES,
      onError: (c) => c.json({ message: 'Ukuran request terlalu besar (maksimal 32MB)' }, 413),
    }),
  );

  app.get('/', (c) => c.json({ name: 'UMKM Manukan Wetan API', status: 'ok' }));
  app.get('/health', (c) => c.json({ status: 'ok' }));

  app.route('/news', newsRouter);
  app.route('/umkm', umkmRouter);
  app.route('/user', userRouter);
  app.route('/dashboard', dashboardRouter);

  app.notFound((c) => c.json({ message: 'Endpoint tidak ditemukan' }, 404));
  app.onError(errorHandler);

  return app;
}

export const app = createApp();
