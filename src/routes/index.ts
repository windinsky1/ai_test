import express from 'express';
import { userRouter } from './userRoutes';
import { postRouter } from './postRoutes';
import { authRouter } from './authRoutes';
import { testRedisConnection } from '../controllers/cacheController';

export const apiRouter = express.Router();

// Health check endpoint
apiRouter.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Test Redis connection endpoint
apiRouter.get('/redis-test', testRedisConnection);

// Mount route handlers
apiRouter.use('/auth', authRouter);
apiRouter.use('/users', userRouter);
apiRouter.use('/posts', postRouter);


