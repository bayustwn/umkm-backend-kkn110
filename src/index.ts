import { Hono } from 'hono';
import { serve } from 'bun';
import news from './router/newsRouter';
import umkmRouter from './router/umkmRouter';
import { cors } from 'hono/cors';
import { bodyLimit } from 'hono/body-limit';
import { secureHeaders } from 'hono/secure-headers';
import userRouter from './router/userRouter';
import dashboardRouter from './router/dashboardRouter';
import { errorHandler } from './middleware/errorHandler';
import { rateLimiter } from './middleware/rateLimiter';
import { env } from './utils/env';

const app = new Hono();

const defaultOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:4173',
];
const allowedOrigins = env.CORS_ORIGINS.length > 0 ? env.CORS_ORIGINS : defaultOrigins;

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
    maxAge: 86400,
  }),
);
app.use('*', rateLimiter(300, 60_000));
app.use(
  '*',
  bodyLimit({
    maxSize: 32 * 1024 * 1024,
    onError: (c) =>
      c.json({ message: 'Ukuran request terlalu besar (maksimal 32MB)' }, 413),
  }),
);

app.get('/', (c) => {
  return c.text("Hello Bayu!, how's your day?");
});

app.route('/news', news);
app.route('/umkm', umkmRouter);
app.route('/user', userRouter);
app.route('/dashboard', dashboardRouter);

app.notFound((c) => c.json({ message: 'Endpoint tidak ditemukan' }, 404));
app.onError(errorHandler);

serve({
  fetch: app.fetch,
  port: env.PORT,
});

// Jangan gunakan `export default app`: Bun >= 1.3 menganggap default export
// dengan properti `fetch` sebagai server config dan akan memanggil serve dua kali.
export { app };
