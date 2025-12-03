import { Request, Response } from 'express';
import { deletePost, getPostById } from '@/models/post';
import { UserRole } from '@/types';

export const remove = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;
    const userRole = req.user!.role;

    // Fetch the post to check ownership
    const existingPost = await getPostById(id);

    if (!existingPost) {
      res.status(404).json({ success: false, error: 'Post not found' });
      return;
    }

    // Authorization: Only author or manager/admin can delete
    const isAuthor = existingPost.author_id === userId;
    const isManagerOrAdmin = [UserRole.MANAGER, UserRole.ADMIN].includes(userRole);

    if (!isAuthor && !isManagerOrAdmin) {
      res.status(403).json({ 
        success: false, 
        error: 'You do not have permission to delete this post' 
      });
      return;
    }

    await deletePost(id);

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ success: false, error: 'Failed to delete post' });
  }
};
