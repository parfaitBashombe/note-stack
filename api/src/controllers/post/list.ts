import { Request, Response } from 'express';
import { getAllPosts } from '@/models/post';
import { PostStatus } from '@/types';

export const list = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const categorySlug = req.query.category as string;
    const authorId = req.query.author as string;
    const status = req.query.status as PostStatus | undefined;

    // Only allow filtering by non-published status if user is authenticated
    const filterStatus = status && req.user ? status : PostStatus.PUBLISHED;

    const { posts, total } = await getAllPosts(page, limit, {
      status: filterStatus,
      categorySlug,
      authorId
    });

    res.status(200).json({
      success: true,
      data: {
        posts,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('List posts error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch posts' });
  }
};
