import { Request, Response } from 'express';
import { findUserById, getUserStats, toUserDTO } from '@/models/user.model';

export const getUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const user = await findUserById(id);
    
    if (!user) {
      res.status(404).json({ success: false, error: 'User not found' });
      return;
    }

    const stats = await getUserStats(id);
    res.status(200).json({
      success: true,
      data: { user: toUserDTO(user), stats }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ success: false, error: 'Failed to get user' });
  }
};
