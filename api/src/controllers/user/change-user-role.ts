import { Request, Response } from 'express';
import { findUserById, updateUserRole, toUserDTO } from '@/models/user.model';
import { UserRole } from '@/types';

export const changeUserRole = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!Object.values(UserRole).includes(role)) {
      res.status(400).json({ success: false, error: 'Invalid role' });
      return;
    }

    const targetUser = await findUserById(id);
    if (!targetUser) {
      res.status(404).json({ success: false, error: 'User not found' });
      return;
    }

    if (req.user?.role === UserRole.MANAGER) {
      if (role === UserRole.MANAGER || role === UserRole.ADMIN) {
        res.status(403).json({ success: false, error: 'Managers cannot promote users to manager or admin roles' });
        return;
      }

      if (targetUser.role === UserRole.MANAGER || targetUser.role === UserRole.ADMIN) {
        res.status(403).json({ success: false, error: 'Managers cannot change the role of other managers or admins' });
        return;
      }
    }

    const updated = await updateUserRole(id, role);
    if (!updated) {
      res.status(400).json({ success: false, error: 'Failed to update role' });
      return;
    }

    const user = await findUserById(id);
    res.status(200).json({
      success: true,
      message: `User role updated to ${role}`,
      data: toUserDTO(user!)
    });
  } catch (error) {
    console.error('Change role error:', error);
    res.status(500).json({ success: false, error: 'Failed to change user role' });
  }
};
