import type { MiddlewareHandler } from 'hono';
import { verify } from 'hono/jwt';
import { z } from 'zod';
import prisma from '../prisma/prisma';
import { env } from '../utils/env';
import type { AppEnv } from '../types';
import { AppError } from './errorHandler';

const jwtPayloadSchema = z.object({
  id: z.string().min(1),
  role: z.string().optional(),
});

const BEARER_TOKEN_PATTERN = /^Bearer\s+(.+)$/i;

export const verifyToken = (adminOnly = false): MiddlewareHandler<AppEnv> => {
  return async (ctx, next) => {
    const authorization = ctx.req.header('authorization');
    const token = authorization?.match(BEARER_TOKEN_PATTERN)?.[1]?.trim();

    if (!token) {
      throw new AppError(401, 'Token tidak valid!');
    }

    let payload: unknown;
    try {
      payload = await verify(token, env.SECRET_KEY, 'HS256');
    } catch {
      throw new AppError(401, 'Token tidak valid atau sudah kedaluwarsa!');
    }

    const parsed = jwtPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      throw new AppError(401, 'Token tidak valid!');
    }

    if (adminOnly && parsed.data.role !== 'admin') {
      throw new AppError(403, 'Akses ditolak!');
    }

    const user = await prisma.user.findUnique({
      where: { id: parsed.data.id },
    });

    if (!user) {
      throw new AppError(401, 'Token tidak valid!');
    }

    ctx.set('user', user);
    await next();
  };
};
