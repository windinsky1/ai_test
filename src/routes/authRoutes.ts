import express from 'express';
import * as authController from '../controllers/authController';
import { requireAuth } from '../middleware/authMiddleware';

export const authRouter = express.Router();

authRouter.post('/register', authController.register);
authRouter.post('/login', authController.login);
authRouter.post('/logout', authController.logout);
authRouter.get('/me', requireAuth, authController.getCurrentUser);

