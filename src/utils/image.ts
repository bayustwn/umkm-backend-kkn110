import { deleteFromStorage, uploadToStorage } from './storage';

/**
 * Mengunggah gambar pengganti (jika ada), menjalankan update database, lalu
 * menghapus gambar lama setelah sukses. Jika update gagal, gambar baru dihapus
 * agar tidak menjadi file yatim di storage.
 */
export async function updateWithReplacedImage<T>(
  existingImage: string | null,
  file: File | undefined,
  update: (imageUrl: string | null) => Promise<T>,
): Promise<T> {
  let newImageUrl: string | null = null;
  let imageUrl = existingImage;

  if (file) {
    newImageUrl = await uploadToStorage(file);
    imageUrl = newImageUrl;
  }

  try {
    const result = await update(imageUrl);
    if (newImageUrl && existingImage) {
      await deleteFromStorage(existingImage);
    }
    return result;
  } catch (error) {
    if (newImageUrl) await deleteFromStorage(newImageUrl);
    throw error;
  }
}
