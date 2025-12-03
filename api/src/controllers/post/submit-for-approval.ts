import { Request, Response } from 'express';
import { submitPostForApproval, getPostById } from '@/models/post';
import { PostStatus } from '@/types';

export const submitForApproval = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user!.userId;

    // Fetch the post to check ownership and status
    const existingPost = await getPostById(id);

    if (!existingPost) {
      res.status(404).json({ success: false, error: 'Post not found' });
      return;
    }

    // Only author can submit their own post
    if (existingPost.author_id !== userId) {
      res.status(403).json({ 
        success: false, 
        error: 'You can only submit your own posts for approval' 
      });
      return;
    }

    // Can only submit if post is in DRAFT or REJECTED status
    if (![PostStatus.DRAFT, PostStatus.REJECTED].includes(existingPost.status)) {
      res.status(400).json({ 
        success: false, 
        error: `Cannot submit post with status: ${existingPost.status}` 
      });
      return;
    }

    const updatedPost = await submitPostForApproval(id);

    res.status(200).json({
      success: true,
      message: 'Post submitted for approval successfully',
      data: updatedPost
    });
  } catch (error) {
    console.error('Submit post error:', error);
    res.status(500).json({ success: false, error: 'Failed to submit post for approval' });
  }
};
