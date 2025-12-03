import { Request, Response } from 'express';
import { updatePost, getPostById } from '@/models/post';
import { UpdatePostRequest, UserRole } from '@/types';

export const update = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData: UpdatePostRequest = req.body;
    const userId = req.user!.userId;
    const userRole = req.user!.role;

    // Fetch the post to check ownership
    const existingPost = await getPostById(id);

    if (!existingPost) {
      res.status(404).json({ success: false, error: 'Post not found' });
      return;
    }

    // Authorization: Only author or manager/admin can update
    const isAuthor = existingPost.author_id === userId;
    const isManagerOrAdmin = [UserRole.MANAGER, UserRole.ADMIN].includes(userRole);

    if (!isAuthor && !isManagerOrAdmin) {
      res.status(403).json({ 
        success: false, 
        error: 'You do not have permission to update this post' 
      });
      return;
    }

    const updatedPost = await updatePost(id, updateData);

    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: updatedPost
    });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ success: false, error: 'Failed to update post' });
  }
};
