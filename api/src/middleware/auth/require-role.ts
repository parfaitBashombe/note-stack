import { Request, Response, NextFunction } from 'express';
import { UserRole } from '@/types';

export const requireRole = (roles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ success: false, error: 'Authentication required' });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        error: `Access denied. Required role: ${roles.join(' or ')}`
      });
      return;
    }
    next();
  };
};

export const isWriter = requireRole([UserRole.WRITER, UserRole.MANAGER, UserRole.ADMIN]);
export const isManager = requireRole([UserRole.MANAGER, UserRole.ADMIN]);
export const isAdmin = requireRole([UserRole.ADMIN]);
