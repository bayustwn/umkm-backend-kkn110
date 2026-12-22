import { Hono } from 'hono';
import type { AppEnv } from '../types';
import {
  getPreviewUmkm,
  getAllUmkm,
  getAllUmkmAdmin,
  getAllCategory,
  addCategory,
  deleteCategory,
  getDetailUmkm,
  getDetailUmkmAdmin,
  getOtherUmkm,
  registerUMKM,
  createUMKMAdmin,
  uploadProduct,
  updateUMKM,
  updateProduct,
  deleteProduct,
  deleteUMKM,
  approveUMKM,
} from '../controller/umkmController';
import { verifyToken } from '../middleware/auth';
import { createRateLimiter } from '../middleware/rateLimiter';

const umkmRouter = new Hono<AppEnv>();

const registerLimiter = createRateLimiter({
  maxRequests: 10,
  windowMs: 10 * 60 * 1000,
  keyPrefix: 'register',
});

umkmRouter.get('/preview', getPreviewUmkm);
umkmRouter.get('/', getAllUmkm);
umkmRouter.get('/category', getAllCategory);
umkmRouter.post('/category', verifyToken(true), addCategory);
umkmRouter.delete('/category/:id', verifyToken(true), deleteCategory);

umkmRouter.get('/admin', verifyToken(true), getAllUmkmAdmin);
umkmRouter.get('/admin/:id', verifyToken(true), getDetailUmkmAdmin);

umkmRouter.get('/other/:id', getOtherUmkm);
umkmRouter.get('/:id', getDetailUmkm);

umkmRouter.post('/register', registerLimiter, registerUMKM);
umkmRouter.post('/', verifyToken(true), createUMKMAdmin);

umkmRouter.post('/product', verifyToken(true), uploadProduct);
umkmRouter.patch('/product/:id', verifyToken(true), updateProduct);
umkmRouter.delete('/product/:id', verifyToken(true), deleteProduct);

umkmRouter.patch('/approve/:id', verifyToken(true), approveUMKM);
umkmRouter.patch('/:id', verifyToken(true), updateUMKM);
umkmRouter.delete('/:id', verifyToken(true), deleteUMKM);

export default umkmRouter;
