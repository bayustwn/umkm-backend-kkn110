import supabase from './supabase';
import { env } from './env';
import { AppError } from '../middleware/errorHandler';

const bucket = env.SUPABASE_BUCKET;

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

type AllowedImage = {
  mime: string;
  ext: string;
  matches: (buffer: Uint8Array) => boolean;
};

const ALLOWED_IMAGES: AllowedImage[] = [
  {
    mime: 'image/jpeg',
    ext: 'jpg',
    matches: (buffer) =>
      buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff,
  },
  {
    mime: 'image/png',
    ext: 'png',
    matches: (buffer) =>
      buffer.length >= 8 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47 &&
      buffer[4] === 0x0d &&
      buffer[5] === 0x0a &&
      buffer[6] === 0x1a &&
      buffer[7] === 0x0a,
  },
  {
    mime: 'image/webp',
    ext: 'webp',
    matches: (buffer) =>
      buffer.length >= 12 &&
      buffer[0] === 0x52 &&
      buffer[1] === 0x49 &&
      buffer[2] === 0x46 &&
      buffer[3] === 0x46 &&
      buffer[8] === 0x57 &&
      buffer[9] === 0x45 &&
      buffer[10] === 0x42 &&
      buffer[11] === 0x50,
  },
];

export function detectImageType(buffer: Uint8Array): AllowedImage | null {
  return ALLOWED_IMAGES.find((type) => type.matches(buffer)) ?? null;
}

export async function uploadToStorage(file: File): Promise<string> {
  if (!(file instanceof File)) {
    throw new AppError(400, 'File gambar tidak valid!');
  }

  if (file.size === 0) {
    throw new AppError(400, 'File gambar kosong!');
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new AppError(400, 'Ukuran gambar maksimal 5MB!');
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detected = detectImageType(buffer);

  if (!detected) {
    throw new AppError(400, 'Format gambar harus JPG, PNG, atau WebP!');
  }

  const fileName = `${crypto.randomUUID()}.${detected.ext}`;

  const { error } = await supabase.storage.from(bucket).upload(fileName, buffer, {
    contentType: detected.mime,
    upsert: false,
    cacheControl: '3600',
  });

  if (error) {
    console.error(`Upload gambar ke storage gagal: ${error.message}`);
    throw new AppError(500, 'Gagal mengunggah gambar. Silakan coba lagi.');
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
  return data.publicUrl;
}

export async function deleteFromStorage(imageUrl: string): Promise<void> {
  try {
    const url = new URL(imageUrl);
    const prefix = `/storage/v1/object/public/${bucket}/`;
    if (!url.pathname.startsWith(prefix)) return;

    const path = decodeURIComponent(url.pathname.slice(prefix.length));
    if (!path || path.includes('..')) return;

    const { error } = await supabase.storage.from(bucket).remove([path]);
    if (error) {
      console.warn(`Gagal menghapus file storage "${path}":`, error.message);
    }
  } catch (err) {
    console.warn('Gagal menghapus file storage:', err);
  }
}

export async function cleanupUploadedFiles(urls: (string | null | undefined)[]): Promise<void> {
  await Promise.allSettled(
    urls.filter((url): url is string => Boolean(url)).map((url) => deleteFromStorage(url)),
  );
}
