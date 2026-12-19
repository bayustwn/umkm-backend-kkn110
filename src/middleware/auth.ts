import type { Context, Next } from 'hono';
import { verify } from 'hono/jwt';
import prisma from '../prisma/prisma';
import { z } from 'zod';
import { env } from '../utils/env';

const jwtPayloadSchema = z.object({
  id: z.string().min(1),
  role: z.string().optional(),
});

export const verifyToken = (admin = false) => {
  return async (ctx: Context, next: Next) => {
    const authorization = ctx.req.header('authorization');
    const token = authorization?.startsWith('Bearer ')
      ? authorization.slice(7).trim()
      : undefined;

    if (!token) {
      return ctx.json({ message: 'Token tidak valid!' }, 401);
    }

    let payload: unknown;
    try {
      payload = await verify(token, env.SECRET_KEY, 'HS256');
    } catch {
      return ctx.json({ message: 'Token tidak valid atau sudah kedaluwarsa!' }, 401);
    }

    const parsed = jwtPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      return ctx.json({ message: 'Token tidak valid!' }, 401);
    }

    if (admin && parsed.data.role !== 'admin') {
      return ctx.json({ message: 'Akses ditolak!' }, 403);
    }

    const user = await prisma.user.findUnique({
      where: { id: parsed.data.id },
    });

    if (!user) {
      return ctx.json({ message: 'Token tidak valid!' }, 401);
    }

    ctx.set('user', user);
    await next();
  };
};
