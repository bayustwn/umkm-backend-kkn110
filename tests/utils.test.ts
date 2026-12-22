import { describe, expect, test } from 'bun:test';
import type { Product, Umkm } from '../src/generated/prisma';
import { sample } from '../src/utils/sample';
import { serializeProduct, serializeUmkmWithProducts } from '../src/utils/umkm';

describe('sample', () => {
  test('membatasi jumlah item tanpa mengubah array asli', () => {
    const items = [1, 2, 3, 4, 5];
    const result = sample(items, 3);

    expect(result).toHaveLength(3);
    expect(new Set(result).size).toBe(3);
    for (const item of result) expect(items).toContain(item);
    expect(items).toEqual([1, 2, 3, 4, 5]);
  });

  test('mengembalikan seluruh item jika limit lebih besar dari panjang array', () => {
    expect(sample([1, 2], 10).sort()).toEqual([1, 2]);
    expect(sample([], 3)).toEqual([]);
  });
});

describe('serializer UMKM', () => {
  const product = {
    id: 'p1',
    price: { toString: () => '15000' },
  } as unknown as Product;

  test('mengubah harga Decimal menjadi number', () => {
    const serialized = serializeProduct(product);
    expect(serialized.price).toBe(15000);
    expect(serialized.id).toBe('p1');
  });

  test('menyerialisasi seluruh produk pada detail UMKM', () => {
    const umkm = { id: 'u1', product: [product] } as unknown as Umkm & { product: Product[] };
    const serialized = serializeUmkmWithProducts(umkm);

    expect(serialized.id).toBe('u1');
    expect(serialized.product).toHaveLength(1);
    expect(serialized.product[0]?.price).toBe(15000);
  });
});
