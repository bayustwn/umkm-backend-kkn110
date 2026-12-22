import { Hono } from 'hono';
import type { AppEnv } from '../types';
import { getDashboard } from '../controller/dashboardController';

const dashboardRouter = new Hono<AppEnv>();

dashboardRouter.get('/', getDashboard);

export default dashboardRouter;
