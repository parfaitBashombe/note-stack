import { Request, Response } from 'express';
import { getPostById } from '@/models/post';
import { PostStatus, UserRole } from '@/types';

export const getById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const post = await getPostById(id);

    if (!post) {
      res.status(404).json({ success: false, error: 'Post not found' });
      return;
    }

    // Authorization: unpublished posts can only be viewed by:
    // 1. The author
    // 2. Managers/Admins
    if (post.status !== PostStatus.PUBLISHED) {
      if (!req.user) {
        res.status(403).json({ 
          success: false, 
          error: 'This post is not published' 
        });
        return;
      }

      const isAuthor = req.user.userId === post.author_id;
      const isManagerOrAdmin = [UserRole.MANAGER, UserRole.ADMIN].includes(req.user.role);

      if (!isAuthor && !isManagerOrAdmin) {
        res.status(403).json({ 
          success: false, 
          error: 'You do not have permission to view this post' 
        });
        return;
      }
    }

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    console.error('Get post by ID error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch post' });
  }
};
