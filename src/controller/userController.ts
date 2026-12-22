import type { Context } from 'hono';
import prisma from '../prisma/prisma';
import { compare, getRounds, hash } from 'bcrypt-ts';
import { sign } from 'hono/jwt';
import { AppError } from '../middleware/errorHandler';
import { loginSchema, updateUserSchema } from '../schemas';
import { env } from '../utils/env';
import type { AppEnv } from '../types';

const PASSWORD_HASH_ROUNDS = 12;

// Hash dummy dengan cost yang sama agar waktu respons login tidak membocorkan
// apakah username terdaftar atau tidak.
const DUMMY_PASSWORD_HASH = '$2b$12$dOohpwdyUcgSS51UfbH7W.sz2sNAG6GExCW6MsbiUgEcGePaFRDIK';

export const login = async (c: Context<AppEnv>) => {
  const body: unknown = await c.req.json();
  const { username, password } = await loginSchema.parseAsync(body);

  const user = await prisma.user.findUnique({ where: { username } });
  const passwordMatches = await compare(password, user?.password ?? DUMMY_PASSWORD_HASH);

  if (!user || !passwordMatches) {
    throw new AppError(401, 'Username atau password salah!');
  }

  // Hash lama (cost 10) di-upgrade ke cost saat ini setelah login berhasil agar
  // waktu verifikasi tetap seragam dengan dummy hash.
  if (getRounds(user.password) < PASSWORD_HASH_ROUNDS) {
    try {
      const upgradedHash = await hash(password, PASSWORD_HASH_ROUNDS);
      await prisma.user.update({ where: { id: user.id }, data: { password: upgradedHash } });
    } catch (error) {
      console.warn('Gagal memperbarui hash password:', error);
    }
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

export const getUserInfo = async (c: Context<AppEnv>) => {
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

export const updateUser = async (c: Context<AppEnv>) => {
  const body: unknown = await c.req.json();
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
  if (newPassword) updateData.password = await hash(newPassword, PASSWORD_HASH_ROUNDS);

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
