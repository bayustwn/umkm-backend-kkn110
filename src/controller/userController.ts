import type { Context } from 'hono';
import prisma from '../prisma/prisma';
import { compare, hash } from 'bcrypt-ts';
import { sign } from 'hono/jwt';
import { AppError } from '../middleware/errorHandler';
import { loginSchema, updateUserSchema } from '../schemas';
import { env } from '../utils/env';

export const login = async (c: Context) => {
  const body = await c.req.json();
  const { username, password } = await loginSchema.parseAsync(body);

  const user = await prisma.user.findUnique({ where: { username } });

  if (!user || !(await compare(password, user.password))) {
    throw new AppError(401, 'Username atau password salah!');
  }

  const nowInSeconds = Math.floor(Date.now() / 1000);
  const payload = {
    id: user.id,
    role: 'admin',
    iat: nowInSeconds,
    exp: nowInSeconds + env.JWT_EXPIRES_IN_SECONDS,
  };
  const token = await sign(payload, env.SECRET_KEY, 'HS256');

  return c.json({ token, message: 'Berhasil login' }, 200);
};

export const getUserInfo = async (c: Context) => {
  // Data kontak publik yang ditampilkan di footer; urutkan agar deterministik.
  const user = await prisma.user.findFirst({
    orderBy: { created_at: 'asc' },
    select: { telp: true, email: true, instagram: true },
  });

  if (!user) throw new AppError(404, 'Data admin tidak ditemukan');

  return c.json(
    {
      message: 'Berhasil mengambil data admin',
      data: { telp: user.telp, email: user.email, instagram: user.instagram },
    },
    200,
  );
};

export const updateUser = async (c: Context) => {
  const body = await c.req.json();
  const { telp, email, instagram, currentPassword, newPassword } =
    await updateUserSchema.parseAsync(body);
  const currentUser = c.get('user');

  if (newPassword) {
    if (!currentPassword) {
      throw new AppError(400, 'Password saat ini wajib diisi untuk mengubah password!');
    }
    if (!(await compare(currentPassword, currentUser.password))) {
      throw new AppError(400, 'Password saat ini salah!');
    }
  }

  const updateData: Record<string, string | null> = {};
  if (telp !== undefined) updateData.telp = telp;
  if (email !== undefined) updateData.email = email;
  if (instagram !== undefined) updateData.instagram = instagram;
  if (newPassword) updateData.password = await hash(newPassword, 10);

  const updatedUser = await prisma.user.update({
    where: { id: currentUser.id },
    data: updateData,
    select: {
      id: true,
      username: true,
      name: true,
      telp: true,
      email: true,
      instagram: true,
      updated_at: true,
    },
  });

  return c.json({ message: 'Profil berhasil diperbarui!', data: updatedUser }, 200);
};
