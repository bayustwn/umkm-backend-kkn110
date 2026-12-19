import type { Context } from 'hono';
import prisma from '../prisma/prisma';
import { uploadToStorage, deleteFromStorage } from '../utils/storage';
import { AppError } from '../middleware/errorHandler';
import { newsSchema } from '../schemas';
import { getImageFile } from '../utils/form';
import { sample } from '../utils/sample';

const newsPreviewSelect = {
  id: true,
  title: true,
  content: true,
  image: true,
  created_at: true,
} as const;

export const uploadNews = async (c: Context) => {
  const body = await c.req.parseBody();
  const parsed = await newsSchema.parseAsync({
    title: body['title'],
    content: body['content'],
  });
  const file = getImageFile(body['image'], {
    required: true,
    label: 'File gambar berita tidak ada!',
  });

  const imageUrl = await uploadToStorage(file!);

  try {
    const news = await prisma.news.create({
      data: {
        id: crypto.randomUUID(),
        title: parsed.title,
        content: parsed.content,
        image: imageUrl,
      },
      select: newsPreviewSelect,
    });

    return c.json({ message: 'Berita berhasil diupload', data: news }, 200);
  } catch (error) {
    await deleteFromStorage(imageUrl);
    throw error;
  }
};

export const getOtherNews = async (c: Context) => {
  const id = c.req.param('id');

  const candidates = await prisma.news.findMany({
    where: { id: { not: id } },
    select: newsPreviewSelect,
    orderBy: { created_at: 'desc' },
    take: 20,
  });

  return c.json(
    { message: 'Berhasil mendapatkan berita!', data: sample(candidates, 3) },
    200,
  );
};

export const getDetailNews = async (c: Context) => {
  const id = c.req.param('id');
  const news = await prisma.news.findUnique({ where: { id } });

  if (!news) throw new AppError(404, 'Berita tidak ditemukan');

  return c.json({ message: 'Berhasil mendapatkan berita', data: news });
};

export const getPreviewNews = async (c: Context) => {
  const news = await prisma.news.findMany({
    take: 6,
    orderBy: { created_at: 'desc' },
    select: newsPreviewSelect,
  });
  return c.json({ message: 'Berhasil mendapatkan berita', data: news });
};

export const getAllNews = async (c: Context) => {
  const news = await prisma.news.findMany({
    orderBy: { created_at: 'desc' },
    select: newsPreviewSelect,
  });
  return c.json({ message: 'Berhasil mendapatkan berita', data: news });
};

export const deleteNews = async (c: Context) => {
  const id = c.req.param('id');
  const news = await prisma.news.findUnique({ where: { id } });

  if (!news) throw new AppError(404, 'Berita tidak ditemukan');

  await prisma.news.delete({ where: { id } });

  if (news.image) {
    await deleteFromStorage(news.image);
  }

  return c.json({ message: 'Berita berhasil dihapus' }, 200);
};

export const editNews = async (c: Context) => {
  const id = c.req.param('id');
  const body = await c.req.parseBody();
  const parsed = await newsSchema.parseAsync({
    title: body['title'],
    content: body['content'],
  });
  const file = getImageFile(body['image'], { label: 'File gambar berita tidak valid!' });

  const news = await prisma.news.findUnique({ where: { id } });
  if (!news) throw new AppError(404, 'Berita tidak ditemukan');

  let newImageUrl: string | null = null;
  let imageUrl = news.image;
  if (file) {
    newImageUrl = await uploadToStorage(file);
    imageUrl = newImageUrl;
  }

  let updated;
  try {
    updated = await prisma.news.update({
      where: { id },
      data: { title: parsed.title, content: parsed.content, image: imageUrl },
      select: newsPreviewSelect,
    });
  } catch (error) {
    if (newImageUrl) await deleteFromStorage(newImageUrl);
    throw error;
  }

  if (newImageUrl && news.image) {
    await deleteFromStorage(news.image);
  }

  return c.json({ message: 'Berita berhasil diupdate', data: updated }, 200);
};
