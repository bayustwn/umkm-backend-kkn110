import { describe, expect, spyOn, test } from 'bun:test';
import {
  MAX_IMAGE_SIZE_BYTES,
  deleteFromStorage,
  detectImageType,
  uploadToStorage,
} from '../src/utils/storage';
import { AppError } from '../src/middleware/errorHandler';

async function expectUploadError(file: File, message: string): Promise<void> {
  let caught: unknown;
  try {
    await uploadToStorage(file);
  } catch (error) {
    caught = error;
  }
  expect(caught).toBeInstanceOf(AppError);
  expect((caught as Error).message).toBe(message);
}

const jpegBytes = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const webpBytes = new Uint8Array([
  0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
]);

describe('detectImageType', () => {
  test('mengenali magic bytes JPEG, PNG, dan WebP', () => {
    expect(detectImageType(jpegBytes)?.mime).toBe('image/jpeg');
    expect(detectImageType(pngBytes)?.mime).toBe('image/png');
    expect(detectImageType(webpBytes)?.mime).toBe('image/webp');
  });

  test('menolak buffer yang tidak dikenali', () => {
    expect(detectImageType(new Uint8Array([0x00, 0x01, 0x02]))).toBeNull();
    expect(detectImageType(new Uint8Array())).toBeNull();
  });
});

describe('uploadToStorage', () => {
  test('menolak file kosong, terlalu besar, dan bukan gambar', async () => {
    const empty = new File([], 'kosong.jpg', { type: 'image/jpeg' });
    await expectUploadError(empty, 'File gambar kosong!');

    const tooLarge = new File([new Uint8Array(MAX_IMAGE_SIZE_BYTES + 1)], 'besar.jpg', {
      type: 'image/jpeg',
    });
    await expectUploadError(tooLarge, 'Ukuran gambar maksimal 5MB!');

    const fakeImage = new File([new Uint8Array([0x00, 0x01, 0x02])], 'palsu.jpg', {
      type: 'image/jpeg',
    });
    await expectUploadError(fakeImage, 'Format gambar harus JPG, PNG, atau WebP!');
  });
});

describe('deleteFromStorage', () => {
  test('mengabaikan URL dari luar bucket tanpa memanggil storage', async () => {
    const warnSpy = spyOn(console, 'warn').mockImplementation(() => {});
    try {
      expect(await deleteFromStorage('https://example.com/gambar.jpg')).toBeUndefined();
      expect(await deleteFromStorage('bukan-url')).toBeUndefined();
    } finally {
      warnSpy.mockRestore();
    }
  });
});
