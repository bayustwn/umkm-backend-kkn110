import type { ErrorHandler } from 'hono';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import { HTTPException } from 'hono/http-exception';
import { ZodError } from 'zod';
import { Prisma } from '../generated/prisma';
import type { AppEnv } from '../types';

export class AppError extends Error {
  constructor(
    public readonly statusCode: ContentfulStatusCode,
    message: string,
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export const errorHandler: ErrorHandler<AppEnv> = (err, c) => {
  if (err instanceof AppError) {
    return c.json({ message: err.message }, err.statusCode);
  }

  if (err instanceof ZodError) {
    return c.json(
      { message: 'Validasi gagal', errors: err.issues.map((issue) => issue.message) },
      400,
    );
  }

  if (err instanceof HTTPException) {
    return c.json({ message: err.message }, err.status);
  }

  if (err instanceof SyntaxError) {
    return c.json({ message: 'Body JSON tidak valid' }, 400);
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    console.error('Prisma validation error:', err.message);
    return c.json({ message: 'Permintaan tidak valid' }, 400);
  }

  if (err instanceof Prisma.PrismaClientInitializationError) {
    console.error('Prisma initialization error:', err.message);
    return c.json({ message: 'Database tidak dapat diakses' }, 500);
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case 'P2002':
        return c.json({ message: 'Data yang sama sudah ada!' }, 409);
      case 'P2003':
        return c.json({ message: 'Data terkait tidak ditemukan!' }, 400);
      case 'P2025':
        return c.json({ message: 'Data tidak ditemukan!' }, 404);
      case 'P2000':
        return c.json({ message: 'Input terlalu panjang!' }, 400);
      case 'P2011':
      case 'P2012':
      case 'P2013':
      case 'P2014':
      case 'P2023':
        return c.json({ message: 'Data tidak valid!' }, 400);
      default:
        console.error('Prisma error:', err.code, err.message);
        return c.json({ message: 'Terjadi kesalahan pada database' }, 500);
    }
  }

  console.error('Unexpected error:', err);
  return c.json({ message: 'Server error' }, 500);
};
