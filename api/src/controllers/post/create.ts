import { Request, Response } from 'express';
import { createPost } from '@/models/post';
import { CreatePostRequest } from '@/types';

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, content, excerpt, cover_image_url, category_ids }: CreatePostRequest = req.body;
    const userId = req.user!.userId;

    if (!title || !content) {
      res.status(400).json({ success: false, error: 'Title and content are required' });
      return;
    }

    const post = await createPost(userId, {
      title,
      content,
      excerpt,
      cover_image_url,
      category_ids
    });

    res.status(201).json({
      success: true,
      message: 'Post created successfully as draft',
      data: post
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ success: false, error: 'Failed to create post' });
  }
};
