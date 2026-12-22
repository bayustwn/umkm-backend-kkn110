import type { Context } from 'hono';
import prisma from '../prisma/prisma';
import { Prisma } from '../generated/prisma';
import { uploadToStorage, cleanupUploadedFiles, deleteFromStorage } from '../utils/storage';
import { updateWithReplacedImage } from '../utils/image';
import { AppError } from '../middleware/errorHandler';
import {
  umkmSchema,
  productSchema,
  updateProductSchema,
  categorySchema,
  productListSchema,
} from '../schemas';
import { getImageFile } from '../utils/form';
import { sample } from '../utils/sample';
import {
  getLowestPrices,
  serializeProduct,
  serializeUmkmWithProducts,
  toAdminUmkmItem,
  toPublicUmkmListItem,
  toUmkmPreviewItem,
  umkmListInclude,
} from '../utils/umkm';
import type { AppEnv } from '../types';

const parseUmkmBody = (body: Record<string, unknown>) =>
  umkmSchema.parseAsync({
    name: body['name'],
    address: body['address'],
    phone: body['phone'],
    description: body['description'],
    categoryId: body['categoryId'],
    latitude: body['latitude'],
    longitude: body['longitude'],
  });

const parseProductsField = (raw: unknown) => {
  if (raw === undefined || raw === null || raw === '') return [];
  if (typeof raw !== 'string') throw new AppError(400, 'Data produk tidak valid!');

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    throw new AppError(400, 'Format data produk tidak valid!');
  }

  return productListSchema.parse(json);
};

const ensureCategoryExists = async (categoryId: string) => {
  const category = await prisma.category.findUnique({
    where: { id: categoryId },
    select: { id: true },
  });
  if (!category) throw new AppError(400, 'Kategori tidak ditemukan!');
};

const createUmkmHandler = async (c: Context<AppEnv>, status: 'pending' | 'active') => {
  const body = await c.req.parseBody();
  const parsed = await parseUmkmBody(body);
  const products = parseProductsField(body['products']);
  const imageFile = getImageFile(body['image'], {
    required: true,
    label: 'File gambar UMKM tidak ada!',
  });
  const productFiles = products.map((_, index) =>
    getImageFile(body[`productImage_${index}`], {
      label: `File gambar produk ke-${index + 1} tidak valid!`,
    }),
  );

  await ensureCategoryExists(parsed.categoryId);

  const uploadedUrls: string[] = [];
  try {
    const imageUrl = await uploadToStorage(imageFile!);
    uploadedUrls.push(imageUrl);

    const productsData = [];
    for (const [index, product] of products.entries()) {
      let productImage: string | null = null;
      const file = productFiles[index];
      if (file) {
        productImage = await uploadToStorage(file);
        uploadedUrls.push(productImage);
      }
      productsData.push({
        id: crypto.randomUUID(),
        name: product.name,
        description: product.description ?? null,
        price: product.price,
        image: productImage,
      });
    }

    const umkm = await prisma.umkm.create({
      data: {
        id: crypto.randomUUID(),
        ...parsed,
        status,
        image: imageUrl,
        product: { create: productsData },
      },
      include: { product: true },
    });

    return c.json(
      {
        message: status === 'active' ? 'UMKM berhasil ditambahkan!' : 'UMKM berhasil didaftarkan!',
        data: serializeUmkmWithProducts(umkm),
      },
      201,
    );
  } catch (error) {
    await cleanupUploadedFiles(uploadedUrls);
    throw error;
  }
};

export const registerUMKM = (c: Context<AppEnv>) => createUmkmHandler(c, 'pending');

export const createUMKMAdmin = (c: Context<AppEnv>) => createUmkmHandler(c, 'active');

const getSampledUmkm = async (limit: number, excludedId?: string) => {
  const candidates = await prisma.umkm.findMany({
    where: {
      status: 'active',
      ...(excludedId ? { id: { not: excludedId } } : {}),
    },
    include: umkmListInclude,
  });

  const selected = sample(candidates, limit);
  const lowestPrices = await getLowestPrices(selected.map((umkm) => umkm.id));
  return selected.map((umkm) => toUmkmPreviewItem(umkm, lowestPrices));
};

export const getOtherUmkm = async (c: Context<AppEnv>) => {
  const result = await getSampledUmkm(8, c.req.param('id'));
  return c.json({ message: 'Berhasil mendapatkan preview UMKM!', data: result }, 200);
};

export const getPreviewUmkm = async (c: Context<AppEnv>) => {
  const result = await getSampledUmkm(4);
  return c.json({ message: 'Berhasil mendapatkan preview UMKM!', data: result }, 200);
};

export const getAllUmkm = async (c: Context<AppEnv>) => {
  const umkmList = await prisma.umkm.findMany({
    where: { status: 'active' },
    include: umkmListInclude,
    orderBy: { name: 'asc' },
  });

  const lowestPrices = await getLowestPrices(umkmList.map((umkm) => umkm.id));
  const result = umkmList.map((umkm) => toPublicUmkmListItem(umkm, lowestPrices));

  return c.json({ message: 'Berhasil mendapatkan seluruh data UMKM!', data: result }, 200);
};

export const getAllUmkmAdmin = async (c: Context<AppEnv>) => {
  const umkmList = await prisma.umkm.findMany({
    include: umkmListInclude,
    orderBy: { name: 'asc' },
  });

  const lowestPrices = await getLowestPrices(umkmList.map((umkm) => umkm.id));
  const result = umkmList.map((umkm) => toAdminUmkmItem(umkm, lowestPrices));

  return c.json(
    { message: 'Berhasil mendapatkan seluruh data UMKM untuk admin!', data: result },
    200,
  );
};

export const deleteUMKM = async (c: Context<AppEnv>) => {
  const id = c.req.param('id');

  const existingUmkm = await prisma.umkm.findUnique({
    where: { id },
    include: { product: { select: { image: true } } },
  });

  if (!existingUmkm) throw new AppError(404, 'UMKM tidak ditemukan!');

  await prisma.umkm.delete({ where: { id } });

  await cleanupUploadedFiles([
    existingUmkm.image,
    ...existingUmkm.product.map((product) => product.image),
  ]);

  return c.json({ message: 'UMKM berhasil dihapus!' }, 200);
};

export const approveUMKM = async (c: Context<AppEnv>) => {
  const id = c.req.param('id');

  const existingUmkm = await prisma.umkm.findUnique({ where: { id }, select: { id: true } });
  if (!existingUmkm) throw new AppError(404, 'UMKM tidak ditemukan!');

  const umkm = await prisma.umkm.update({
    where: { id },
    data: { status: 'active' },
  });

  return c.json({ message: 'UMKM berhasil disetujui!', data: umkm }, 200);
};

export const getAllCategory = async (c: Context<AppEnv>) => {
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });
  return c.json({ message: 'Berhasil mendapatkan seluruh kategori!', data: categories }, 200);
};

export const addCategory = async (c: Context<AppEnv>) => {
  const body: unknown = await c.req.json();
  const parsed = await categorySchema.parseAsync(body);

  try {
    const category = await prisma.category.create({
      data: { id: crypto.randomUUID(), name: parsed.name },
    });
    return c.json({ message: 'Kategori berhasil ditambahkan!', data: category }, 201);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      throw new AppError(400, 'Kategori dengan nama tersebut sudah ada!');
    }
    throw error;
  }
};

export const deleteCategory = async (c: Context<AppEnv>) => {
  const id = c.req.param('id');

  const existingCategory = await prisma.category.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      _count: { select: { umkm: true } },
    },
  });

  if (!existingCategory) throw new AppError(404, 'Kategori tidak ditemukan!');

  if (existingCategory._count.umkm > 0) {
    throw new AppError(
      400,
      `Kategori "${existingCategory.name}" tidak dapat dihapus karena masih digunakan oleh ${existingCategory._count.umkm} UMKM!`,
    );
  }

  try {
    await prisma.category.delete({ where: { id } });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
      throw new AppError(
        400,
        `Kategori "${existingCategory.name}" tidak dapat dihapus karena masih digunakan!`,
      );
    }
    throw error;
  }

  return c.json({ message: 'Kategori berhasil dihapus!' }, 200);
};

const findUmkmDetail = async (id: string, onlyActive: boolean) => {
  const umkm = await prisma.umkm.findFirst({
    where: onlyActive ? { id, status: 'active' } : { id },
    include: {
      category: { select: { id: true, name: true } },
      product: true,
    },
  });

  if (!umkm) throw new AppError(404, 'UMKM tidak ditemukan');

  return serializeUmkmWithProducts(umkm);
};

export const getDetailUmkm = async (c: Context<AppEnv>) => {
  const umkm = await findUmkmDetail(c.req.param('id'), true);
  return c.json({ message: 'Berhasil mendapatkan detail UMKM!', data: umkm }, 200);
};

export const getDetailUmkmAdmin = async (c: Context<AppEnv>) => {
  const umkm = await findUmkmDetail(c.req.param('id'), false);
  return c.json({ message: 'Berhasil mendapatkan detail UMKM!', data: umkm }, 200);
};

export const uploadProduct = async (c: Context<AppEnv>) => {
  const body = await c.req.parseBody();
  const parsed = await productSchema.parseAsync({
    umkmId: body['umkmId'],
    name: body['name'],
    description: body['description'],
    price: body['price'],
  });
  const file = getImageFile(body['image'], { label: 'File gambar produk tidak valid!' });

  const umkm = await prisma.umkm.findUnique({
    where: { id: parsed.umkmId },
    select: { id: true },
  });
  if (!umkm) throw new AppError(400, 'UMKM tidak ditemukan!');

  let imageUrl: string | null = null;
  if (file) {
    imageUrl = await uploadToStorage(file);
  }

  try {
    const product = await prisma.product.create({
      data: {
        id: crypto.randomUUID(),
        name: parsed.name,
        description: parsed.description ?? null,
        image: imageUrl,
        price: parsed.price,
        umkmId: parsed.umkmId,
      },
    });

    return c.json({ message: 'Produk berhasil diupload!', data: serializeProduct(product) }, 201);
  } catch (error) {
    if (imageUrl) await deleteFromStorage(imageUrl);
    throw error;
  }
};

export const updateUMKM = async (c: Context<AppEnv>) => {
  const id = c.req.param('id');
  const existingUmkm = await prisma.umkm.findUnique({ where: { id } });
  if (!existingUmkm) throw new AppError(404, 'UMKM tidak ditemukan!');

  const body = await c.req.parseBody();
  const parsed = await parseUmkmBody(body);
  const file = getImageFile(body['image'], { label: 'File gambar UMKM tidak valid!' });
  await ensureCategoryExists(parsed.categoryId);

  const updatedUmkm = await updateWithReplacedImage(existingUmkm.image, file, (imageUrl) =>
    prisma.umkm.update({
      where: { id },
      data: { ...parsed, image: imageUrl },
    }),
  );

  return c.json({ message: 'UMKM berhasil diperbarui!', data: updatedUmkm }, 200);
};

export const updateProduct = async (c: Context<AppEnv>) => {
  const id = c.req.param('id');
  const existingProduct = await prisma.product.findUnique({ where: { id } });
  if (!existingProduct) throw new AppError(404, 'Produk tidak ditemukan!');

  const body = await c.req.parseBody();
  const parsed = await updateProductSchema.parseAsync({
    name: body['name'],
    description: body['description'],
    price: body['price'],
  });
  const file = getImageFile(body['image'], { label: 'File gambar produk tidak valid!' });

  const updatedProduct = await updateWithReplacedImage(existingProduct.image, file, (imageUrl) =>
    prisma.product.update({
      where: { id },
      data: {
        name: parsed.name,
        description: parsed.description,
        price: parsed.price,
        image: imageUrl,
      },
    }),
  );

  return c.json(
    { message: 'Produk berhasil diperbarui!', data: serializeProduct(updatedProduct) },
    200,
  );
};

export const deleteProduct = async (c: Context<AppEnv>) => {
  const id = c.req.param('id');

  const existingProduct = await prisma.product.findUnique({ where: { id } });
  if (!existingProduct) throw new AppError(404, 'Produk tidak ditemukan!');

  await prisma.product.delete({ where: { id } });

  if (existingProduct.image) {
    await deleteFromStorage(existingProduct.image);
  }

  return c.json({ message: 'Produk berhasil dihapus!' }, 200);
};
