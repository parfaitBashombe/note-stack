import { Request, Response } from 'express';
import { getPostBySlug } from '@/models/post';
import { PostStatus, UserRole } from '@/types';

export const getBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const post = await getPostBySlug(slug);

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
    console.error('Get post error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch post' });
  }
};
