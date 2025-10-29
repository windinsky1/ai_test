import express from 'express';
import * as postController from '../controllers/postController';

export const postRouter = express.Router();

postRouter.get('/', postController.getPosts);
postRouter.get('/:id', postController.getPostById);
postRouter.post('/', postController.createPost);


