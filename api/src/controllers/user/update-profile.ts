import { Request, Response } from 'express';
import { findUserById, updateUserProfile, toUserDTO } from '@/models/user.model';

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (!req.user || req.user.userId !== id) {
      res.status(403).json({ success: false, error: 'You can only update your own profile' });
      return;
    }

    const { full_name, bio, avatar_url } = req.body;
    const updated = await updateUserProfile(id, { full_name, bio, avatar_url });

    if (!updated) {
      res.status(400).json({ success: false, error: 'No changes made' });
      return;
    }

    const user = await findUserById(id);
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: toUserDTO(user!)
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ success: false, error: 'Failed to update profile' });
  }
};
