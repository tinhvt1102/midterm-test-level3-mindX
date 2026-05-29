import express from 'express';
import { createPost, updatePost } from '../controllers/postController.js';
import authMiddleware from '../middlewares/auth.js';

const router=express.Router();

router.post('/', authMiddleware, createPost);
router.put('/:id', authMiddleware, updatePost);

export default router;