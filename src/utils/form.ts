import { AppError } from '../middleware/errorHandler';

export function getImageFile(
  value: unknown,
  options: { required?: boolean; label?: string } = {},
): File | undefined {
  const { required = false, label = 'File gambar tidak valid!' } = options;

  if (value === undefined || value === null || value === '') {
    if (required) throw new AppError(400, label);
    return undefined;
  }

  if (!(value instanceof File)) {
    throw new AppError(400, label);
  }

  return value;
}
