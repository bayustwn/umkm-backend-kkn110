import type { Context } from 'hono';
import prisma from '../prisma/prisma';
import { uploadToStorage, deleteFromStorage, cleanupUploadedFiles } from '../utils/storage';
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

const getLowestPrices = async (umkmIds: string[]): Promise<Map<string, number | null>> => {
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
};

const createUmkmHandler = async (c: Context, status: 'pending' | 'active') => {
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
    for (let i = 0; i < products.length; i++) {
      const product = products[i];
      let productImage: string | null = null;
      const file = productFiles[i];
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
        message:
          status === 'active' ? 'UMKM berhasil ditambahkan!' : 'UMKM berhasil didaftarkan!',
        data: umkm,
      },
      201,
    );
  } catch (error) {
    await cleanupUploadedFiles(uploadedUrls);
    throw error;
  }
};

export const registerUMKM = (c: Context) => createUmkmHandler(c, 'pending');

export const createUMKMAdmin = (c: Context) => createUmkmHandler(c, 'active');

export const getOtherUmkm = async (c: Context) => {
  const excludedId = c.req.param('id');

  const candidates = await prisma.umkm.findMany({
    where: { status: 'active', id: { not: excludedId } },
    include: { category: true, _count: { select: { product: true } } },
  });

  const selected = sample(candidates, 8);
  const lowestPrices = await getLowestPrices(selected.map((umkm) => umkm.id));

  const result = selected.map((umkm) => ({
    id: umkm.id,
    name: umkm.name,
    address: umkm.address,
    phone: umkm.phone,
    description: umkm.description,
    status: umkm.status,
    image: umkm.image,
    latitude: umkm.latitude,
    longitude: umkm.longitude,
    category: umkm.category?.name ?? '',
    productCount: umkm._count.product,
    lowestPrice: lowestPrices.get(umkm.id) ?? null,
  }));

  return c.json({ message: 'Berhasil mendapatkan preview UMKM!', data: result }, 200);
};

export const getPreviewUmkm = async (c: Context) => {
  const candidates = await prisma.umkm.findMany({
    where: { status: 'active' },
    include: { category: true, _count: { select: { product: true } } },
  });

  const selected = sample(candidates, 4);
  const lowestPrices = await getLowestPrices(selected.map((umkm) => umkm.id));

  const result = selected.map((umkm) => ({
    id: umkm.id,
    name: umkm.name,
    address: umkm.address,
    phone: umkm.phone,
    description: umkm.description,
    status: umkm.status,
    image: umkm.image,
    latitude: umkm.latitude,
    longitude: umkm.longitude,
    category: umkm.category?.name ?? '',
    productCount: umkm._count.product,
    lowestPrice: lowestPrices.get(umkm.id) ?? null,
  }));

  return c.json({ message: 'Berhasil mendapatkan preview UMKM!', data: result }, 200);
};

export const getAllUmkm = async (c: Context) => {
  const umkmList = await prisma.umkm.findMany({
    where: { status: 'active' },
    include: { category: true, _count: { select: { product: true } } },
    orderBy: { name: 'asc' },
  });

  const lowestPrices = await getLowestPrices(umkmList.map((umkm) => umkm.id));

  const result = umkmList.map((umkm) => ({
    id: umkm.id,
    name: umkm.name,
    image: umkm.image,
    address: umkm.address,
    description: umkm.description,
    productCount: umkm._count.product,
    category: umkm.category?.name ?? '',
    lowestPrice: lowestPrices.get(umkm.id) ?? null,
  }));

  return c.json({ message: 'Berhasil mendapatkan seluruh data UMKM!', data: result }, 200);
};

export const getAllUmkmAdmin = async (c: Context) => {
  const umkmList = await prisma.umkm.findMany({
    include: { category: true, _count: { select: { product: true } } },
    orderBy: { name: 'asc' },
  });

  const lowestPrices = await getLowestPrices(umkmList.map((umkm) => umkm.id));

  const result = umkmList.map((umkm) => ({
    id: umkm.id,
    name: umkm.name,
    image: umkm.image,
    address: umkm.address,
    description: umkm.description,
    status: umkm.status,
    phone: umkm.phone,
    productCount: umkm._count.product,
    category: umkm.category?.name ?? '',
    lowestPrice: lowestPrices.get(umkm.id) ?? null,
  }));

  return c.json(
    { message: 'Berhasil mendapatkan seluruh data UMKM untuk admin!', data: result },
    200,
  );
};

export const deleteUMKM = async (c: Context) => {
  const id = c.req.param('id');

  const existingUmkm = await prisma.umkm.findUnique({
    where: { id },
    include: { product: true },
  });

  if (!existingUmkm) throw new AppError(404, 'UMKM tidak ditemukan!');

  const imageUrls = [
    existingUmkm.image,
    ...existingUmkm.product.map((product) => product.image),
  ];

  await prisma.$transaction([
    prisma.product.deleteMany({ where: { umkmId: id } }),
    prisma.umkm.delete({ where: { id } }),
  ]);

  await cleanupUploadedFiles(imageUrls);

  return c.json({ message: 'UMKM berhasil dihapus!' }, 200);
};

export const approveUMKM = async (c: Context) => {
  const id = c.req.param('id');

  const existingUmkm = await prisma.umkm.findUnique({ where: { id }, select: { id: true } });
  if (!existingUmkm) throw new AppError(404, 'UMKM tidak ditemukan!');

  const umkm = await prisma.umkm.update({
    where: { id },
    data: { status: 'active' },
  });

  return c.json({ message: 'UMKM berhasil disetujui!', data: umkm }, 200);
};

export const getAllCategory = async (c: Context) => {
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });
  return c.json({ message: 'Berhasil mendapatkan seluruh kategori!', data: categories }, 200);
};

export const addCategory = async (c: Context) => {
  const body = await c.req.json();
  const parsed = await categorySchema.parseAsync(body);

  const existingCategory = await prisma.category.findFirst({ where: { name: parsed.name } });
  if (existingCategory) throw new AppError(400, 'Kategori dengan nama tersebut sudah ada!');

  const category = await prisma.category.create({
    data: { id: crypto.randomUUID(), name: parsed.name },
  });

  return c.json({ message: 'Kategori berhasil ditambahkan!', data: category }, 201);
};

export const deleteCategory = async (c: Context) => {
  const id = c.req.param('id');

  const existingCategory = await prisma.category.findUnique({
    where: { id },
    include: { umkm: true },
  });

  if (!existingCategory) throw new AppError(404, 'Kategori tidak ditemukan!');

  if (existingCategory.umkm.length > 0) {
    throw new AppError(
      400,
      `Kategori "${existingCategory.name}" tidak dapat dihapus karena masih digunakan oleh ${existingCategory.umkm.length} UMKM!`,
    );
  }

  await prisma.category.delete({ where: { id } });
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

  return umkm;
};

export const getDetailUmkm = async (c: Context) => {
  const umkm = await findUmkmDetail(c.req.param('id'), true);
  return c.json({ message: 'Berhasil mendapatkan produk untuk UMKM!', data: umkm }, 200);
};

export const getDetailUmkmAdmin = async (c: Context) => {
  const umkm = await findUmkmDetail(c.req.param('id'), false);
  return c.json({ message: 'Berhasil mendapatkan detail UMKM!', data: umkm }, 200);
};

export const uploadProduct = async (c: Context) => {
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

    return c.json({ message: 'Produk berhasil diupload!', data: product }, 201);
  } catch (error) {
    if (imageUrl) await deleteFromStorage(imageUrl);
    throw error;
  }
};

export const updateUMKM = async (c: Context) => {
  const id = c.req.param('id');
  const body = await c.req.parseBody();

  const existingUmkm = await prisma.umkm.findUnique({ where: { id } });
  if (!existingUmkm) throw new AppError(404, 'UMKM tidak ditemukan!');

  const parsed = await parseUmkmBody(body);
  const file = getImageFile(body['image'], { label: 'File gambar UMKM tidak valid!' });
  await ensureCategoryExists(parsed.categoryId);

  let newImageUrl: string | null = null;
  let imageUrl = existingUmkm.image;
  if (file) {
    newImageUrl = await uploadToStorage(file);
    imageUrl = newImageUrl;
  }

  let updatedUmkm;
  try {
    updatedUmkm = await prisma.umkm.update({
      where: { id },
      data: { ...parsed, image: imageUrl },
    });
  } catch (error) {
    if (newImageUrl) await deleteFromStorage(newImageUrl);
    throw error;
  }

  if (newImageUrl && existingUmkm.image) {
    await deleteFromStorage(existingUmkm.image);
  }

  return c.json({ message: 'UMKM berhasil diperbarui!', data: updatedUmkm }, 200);
};

export const updateProduct = async (c: Context) => {
  const id = c.req.param('id');
  const body = await c.req.parseBody();

  const existingProduct = await prisma.product.findUnique({ where: { id } });
  if (!existingProduct) throw new AppError(404, 'Produk tidak ditemukan!');

  const parsed = await updateProductSchema.parseAsync({
    name: body['name'],
    description: body['description'],
    price: body['price'],
  });
  const file = getImageFile(body['image'], { label: 'File gambar produk tidak valid!' });

  let newImageUrl: string | null = null;
  let imageUrl = existingProduct.image;
  if (file) {
    newImageUrl = await uploadToStorage(file);
    imageUrl = newImageUrl;
  }

  let updatedProduct;
  try {
    updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name: parsed.name,
        description: parsed.description,
        price: parsed.price,
        image: imageUrl,
      },
    });
  } catch (error) {
    if (newImageUrl) await deleteFromStorage(newImageUrl);
    throw error;
  }

  if (newImageUrl && existingProduct.image) {
    await deleteFromStorage(existingProduct.image);
  }

  return c.json({ message: 'Produk berhasil diperbarui!', data: updatedProduct }, 200);
};

export const deleteProduct = async (c: Context) => {
  const id = c.req.param('id');

  const existingProduct = await prisma.product.findUnique({ where: { id } });
  if (!existingProduct) throw new AppError(404, 'Produk tidak ditemukan!');

  await prisma.product.delete({ where: { id } });

  if (existingProduct.image) {
    await deleteFromStorage(existingProduct.image);
  }

  return c.json({ message: 'Produk berhasil dihapus!' }, 200);
};
