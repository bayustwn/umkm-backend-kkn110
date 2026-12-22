import { Hono } from 'hono';
import type { AppEnv } from '../types';
import {
  getAllNews,
  getDetailNews,
  getOtherNews,
  getPreviewNews,
  uploadNews,
  deleteNews,
  editNews,
} from '../controller/newsController';
import { verifyToken } from '../middleware/auth';

const news = new Hono<AppEnv>();

news.get('/', getAllNews);
news.get('/preview', getPreviewNews);
news.get('/other/:id', getOtherNews);
news.get('/:id', getDetailNews);
news.post('/upload', verifyToken(true), uploadNews);
news.delete('/:id', verifyToken(true), deleteNews);
news.patch('/edit/:id', verifyToken(true), editNews);

export default news;
