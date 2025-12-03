import { Request, Response } from 'express';
import { rejectPost, getPostById } from '@/models/post';
import { PostStatus } from '@/types';

export const reject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    if (!reason || reason.trim().length === 0) {
      res.status(400).json({ success: false, error: 'Rejection reason is required' });
      return;
    }

    // Fetch the post to check status
    const existingPost = await getPostById(id);

    if (!existingPost) {
      res.status(404).json({ success: false, error: 'Post not found' });
      return;
    }

    // Can only reject if post is in PENDING_APPROVAL status
    if (existingPost.status !== PostStatus.PENDING_APPROVAL) {
      res.status(400).json({ 
        success: false, 
        error: `Cannot reject post with status: ${existingPost.status}` 
      });
      return;
    }

    const rejectedPost = await rejectPost(id, reason);

    res.status(200).json({
      success: true,
      message: 'Post rejected successfully',
      data: rejectedPost
    });
  } catch (error) {
    console.error('Reject post error:', error);
    res.status(500).json({ success: false, error: 'Failed to reject post' });
  }
};
