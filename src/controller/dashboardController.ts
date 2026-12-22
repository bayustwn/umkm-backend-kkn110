import type { Context } from 'hono';
import prisma from '../prisma/prisma';
import { getLowestPrices } from '../utils/umkm';
import type { AppEnv } from '../types';

export const getDashboard = async (c: Context<AppEnv>) => {
  const [news, newsCount, umkmRaw, umkmCount] = await Promise.all([
    prisma.news.findMany({ take: 4, orderBy: { created_at: 'desc' } }),
    prisma.news.count(),
    prisma.umkm.findMany({
      where: { status: 'active' },
      take: 4,
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        image: true,
        address: true,
        phone: true,
        description: true,
        category: true,
        _count: { select: { product: true } },
      },
    }),
    prisma.umkm.count({ where: { status: 'active' } }),
  ]);

  const lowestPrices = await getLowestPrices(umkmRaw.map((umkm) => umkm.id));
  const umkmWithPrice = umkmRaw.map((umkm) => ({
    ...umkm,
    lowestPrice: lowestPrices.get(umkm.id) ?? null,
  }));

  return c.json({
    message: 'Berhasil mendapatkan dashboard.',
    data: {
      news: { items: news, total: newsCount },
      umkm: { items: umkmWithPrice, total: umkmCount },
    },
  });
};
