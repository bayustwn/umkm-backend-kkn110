import { describe, expect, test } from 'bun:test';
import { getImageFile } from '../src/utils/form';
import { AppError } from '../src/middleware/errorHandler';

describe('getImageFile', () => {
  const file = new File([new Uint8Array([0xff, 0xd8, 0xff])], 'foto.jpg', {
    type: 'image/jpeg',
  });

  test('mengembalikan undefined jika file opsional tidak dikirim', () => {
    expect(getImageFile(undefined)).toBeUndefined();
    expect(getImageFile('')).toBeUndefined();
    expect(getImageFile(null)).toBeUndefined();
  });

  test('melempar error jika file wajib tidak dikirim', () => {
    expect(() => getImageFile(undefined, { required: true, label: 'Wajib!' })).toThrow(
      new AppError(400, 'Wajib!'),
    );
  });

  test('menolak nilai yang bukan File', () => {
    expect(() => getImageFile('bukan-file', { label: 'Tidak valid!' })).toThrow(
      new AppError(400, 'Tidak valid!'),
    );
  });

  test('mengembalikan File yang valid', () => {
    expect(getImageFile(file)).toBe(file);
  });
});
