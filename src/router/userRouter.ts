import { Hono } from 'hono';
import type { AppEnv } from '../types';
import { login, getUserInfo, updateUser } from '../controller/userController';
import { verifyToken } from '../middleware/auth';
import { createRateLimiter } from '../middleware/rateLimiter';

const userRouter = new Hono<AppEnv>();

const loginLimiter = createRateLimiter({
  maxRequests: 10,
  windowMs: 15 * 60 * 1000,
  keyPrefix: 'login',
});

userRouter.post('/login', loginLimiter, login);
userRouter.get('/info', getUserInfo);
userRouter.put('/update', verifyToken(true), updateUser);

export default userRouter;
