import { createPrismaClient } from '../src/prisma/client';
import { SEED_CATEGORIES, SEED_UMKM, validateSeedData } from './seed-data';

const dryRun = Bun.env.SEED_DRY_RUN === '1' || Bun.env.SEED_DRY_RUN === 'true';

function printSummary(): void {
  const result = validateSeedData();
  if (result.errors.length > 0) {
    for (const error of result.errors) console.error(`- ${error}`);
    throw new Error(`Data seed tidak valid (${result.errors.length} kesalahan).`);
  }

  console.log('Data seed valid:');
  console.log(`- ${result.umkmCount} UMKM, ${result.productCount} produk`);
  console.log(`- Deskripsi UMKM terpanjang: ${result.maxUmkmDescription} karakter`);
  console.log(`- Deskripsi produk terpanjang: ${result.maxProductDescription} karakter`);
}

async function seed(): Promise<void> {
  const prisma = createPrismaClient();

  try {
    const existingUmkm = await prisma.umkm.findMany({ select: { id: true } });
    const existingProducts = await prisma.product.findMany({ select: { id: true } });
    const existingUmkmIds = new Set(existingUmkm.map((item) => item.id));
    const existingProductIds = new Set(existingProducts.map((item) => item.id));

    const totalProducts = SEED_UMKM.reduce((total, umkm) => total + umkm.products.length, 0);

    const result = await prisma.$transaction(
      async (tx) => {
        for (const category of SEED_CATEGORIES) {
          await tx.category.upsert({
            where: { id: category.id },
            update: { name: category.name },
            create: category,
          });
        }

        let umkmCreated = 0;
        let umkmUpdated = 0;
        let productCreated = 0;
        let productUpdated = 0;

        for (const umkm of SEED_UMKM) {
          const { products, ...data } = umkm;
          const umkmExists = existingUmkmIds.has(umkm.id);

          await tx.umkm.upsert({
            where: { id: umkm.id },
            // Data lain (alamat, telepon, koordinat, kategori, status) dipertahankan saat update.
            update: {
              name: data.name,
              description: data.description,
              image: data.image,
            },
            create: data,
          });

          if (umkmExists) umkmUpdated += 1;
          else umkmCreated += 1;

          for (const product of products) {
            const productExists = existingProductIds.has(product.id);

            await tx.product.upsert({
              where: { id: product.id },
              // Harga yang sudah ada tidak ditimpa saat seed dijalankan ulang.
              update: {
                name: product.name,
                description: product.description,
                image: product.image,
                umkmId: umkm.id,
              },
              create: { ...product, umkmId: umkm.id },
            });

            if (productExists) productUpdated += 1;
            else productCreated += 1;
          }
        }

        return { umkmCreated, umkmUpdated, productCreated, productUpdated };
      },
      { maxWait: 10_000, timeout: 180_000 },
    );

    console.log('Seed selesai:');
    console.log(
      `- UMKM: ${result.umkmCreated} baru, ${result.umkmUpdated} diperbarui (total ${SEED_UMKM.length})`,
    );
    console.log(
      `- Produk: ${result.productCreated} baru, ${result.productUpdated} diperbarui (total ${totalProducts})`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

if (dryRun) {
  printSummary();
} else {
  printSummary();
  await seed();
}
