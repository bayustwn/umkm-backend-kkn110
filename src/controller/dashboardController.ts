import type { Context } from 'hono';
import prisma from '../prisma/prisma';

export const getDashboard = async (c: Context) => {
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

  const priceGroups = umkmRaw.length
    ? await prisma.product.groupBy({
        by: ['umkmId'],
        where: { umkmId: { in: umkmRaw.map((u) => u.id) } },
        _min: { price: true },
      })
    : [];

  const lowestPrices = new Map(
    priceGroups.map((group) => [
      group.umkmId,
      group._min.price !== null ? Number(group._min.price) : null,
    ]),
  );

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
