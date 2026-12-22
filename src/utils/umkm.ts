import type { Prisma, Product, Umkm } from '../generated/prisma';
import prisma from '../prisma/prisma';

export const umkmListInclude = {
  category: { select: { name: true } },
  _count: { select: { product: true } },
} satisfies Prisma.UmkmInclude;

type UmkmWithListRelations = Prisma.UmkmGetPayload<{ include: typeof umkmListInclude }>;

export async function getLowestPrices(umkmIds: string[]): Promise<Map<string, number | null>> {
  if (umkmIds.length === 0) return new Map();

  const groups = await prisma.product.groupBy({
    by: ['umkmId'],
    where: { umkmId: { in: umkmIds } },
    _min: { price: true },
  });

  return new Map(
    groups.map((group) => [
      group.umkmId,
      group._min.price !== null ? Number(group._min.price) : null,
    ]),
  );
}

export function toPublicUmkmListItem(
  umkm: UmkmWithListRelations,
  lowestPrices: Map<string, number | null>,
) {
  return {
    id: umkm.id,
    name: umkm.name,
    image: umkm.image,
    address: umkm.address,
    description: umkm.description,
    productCount: umkm._count.product,
    category: umkm.category.name,
    lowestPrice: lowestPrices.get(umkm.id) ?? null,
  };
}

export function toUmkmPreviewItem(
  umkm: UmkmWithListRelations,
  lowestPrices: Map<string, number | null>,
) {
  return {
    id: umkm.id,
    name: umkm.name,
    address: umkm.address,
    phone: umkm.phone,
    description: umkm.description,
    status: umkm.status,
    image: umkm.image,
    latitude: umkm.latitude,
    longitude: umkm.longitude,
    category: umkm.category.name,
    productCount: umkm._count.product,
    lowestPrice: lowestPrices.get(umkm.id) ?? null,
  };
}

export function toAdminUmkmItem(
  umkm: UmkmWithListRelations,
  lowestPrices: Map<string, number | null>,
) {
  return {
    id: umkm.id,
    name: umkm.name,
    image: umkm.image,
    address: umkm.address,
    description: umkm.description,
    status: umkm.status,
    phone: umkm.phone,
    productCount: umkm._count.product,
    category: umkm.category.name,
    lowestPrice: lowestPrices.get(umkm.id) ?? null,
  };
}

export function serializeProduct(product: Product): Omit<Product, 'price'> & { price: number } {
  return { ...product, price: Number(product.price) };
}

export function serializeUmkmWithProducts<T extends Umkm & { product: Product[] }>(
  umkm: T,
): Omit<T, 'product'> & { product: (Omit<Product, 'price'> & { price: number })[] } {
  return {
    ...umkm,
    product: umkm.product.map(serializeProduct),
  };
}
