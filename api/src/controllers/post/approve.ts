import { Request, Response } from 'express';
import { approvePost, getPostById } from '@/models/post';
import { PostStatus } from '@/types';

export const approve = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Fetch the post to check status
    const existingPost = await getPostById(id);

    if (!existingPost) {
      res.status(404).json({ success: false, error: 'Post not found' });
      return;
    }

    // Can only approve if post is in PENDING_APPROVAL status
    if (existingPost.status !== PostStatus.PENDING_APPROVAL) {
      res.status(400).json({ 
        success: false, 
        error: `Cannot approve post with status: ${existingPost.status}` 
      });
      return;
    }

    const approvedPost = await approvePost(id);

    res.status(200).json({
      success: true,
      message: 'Post approved and published successfully',
      data: approvedPost
    });
  } catch (error) {
    console.error('Approve post error:', error);
    res.status(500).json({ success: false, error: 'Failed to approve post' });
  }
};
