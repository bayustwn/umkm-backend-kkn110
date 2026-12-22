import { beforeEach, describe, expect, mock, test } from 'bun:test';

const uploadToStorage = mock((): Promise<string> => Promise.resolve('https://cdn.example/new.jpg'));
const deleteFromStorage = mock((): Promise<void> => Promise.resolve());

void mock.module('../src/utils/storage', () => ({
  uploadToStorage,
  deleteFromStorage,
}));

const { updateWithReplacedImage } = await import('../src/utils/image');

describe('updateWithReplacedImage', () => {
  const newFile = new File([new Uint8Array([0xff, 0xd8, 0xff])], 'baru.jpg', {
    type: 'image/jpeg',
  });

  beforeEach(() => {
    uploadToStorage.mockClear();
    deleteFromStorage.mockClear();
  });

  test('mempertahankan gambar lama jika tidak ada file baru', async () => {
    const result = await updateWithReplacedImage('https://cdn.example/lama.jpg', undefined, (url) =>
      Promise.resolve({ image: url }),
    );

    expect(result).toEqual({ image: 'https://cdn.example/lama.jpg' });
    expect(uploadToStorage).not.toHaveBeenCalled();
    expect(deleteFromStorage).not.toHaveBeenCalled();
  });

  test('mengunggah gambar baru lalu menghapus gambar lama setelah update sukses', async () => {
    const result = await updateWithReplacedImage('https://cdn.example/lama.jpg', newFile, (url) =>
      Promise.resolve({ image: url }),
    );

    expect(result).toEqual({ image: 'https://cdn.example/new.jpg' });
    expect(uploadToStorage).toHaveBeenCalledWith(newFile);
    expect(deleteFromStorage).toHaveBeenCalledTimes(1);
    expect(deleteFromStorage).toHaveBeenCalledWith('https://cdn.example/lama.jpg');
  });

  test('tidak menghapus gambar lama jika update gagal, dan menghapus gambar baru', async () => {
    let caught: unknown;
    try {
      await updateWithReplacedImage('https://cdn.example/lama.jpg', newFile, () =>
        Promise.reject(new Error('gagal update')),
      );
    } catch (error) {
      caught = error;
    }
    expect((caught as Error).message).toBe('gagal update');

    expect(deleteFromStorage).toHaveBeenCalledTimes(1);
    expect(deleteFromStorage).toHaveBeenCalledWith('https://cdn.example/new.jpg');
  });

  test('tidak menghapus apa pun saat membuat data baru tanpa gambar lama', async () => {
    const result = await updateWithReplacedImage(null, newFile, (url) =>
      Promise.resolve({ image: url }),
    );

    expect(result).toEqual({ image: 'https://cdn.example/new.jpg' });
    expect(deleteFromStorage).not.toHaveBeenCalled();
  });
});
