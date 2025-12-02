import { Request, Response, NextFunction } from 'express';
import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { JWTPayload, UserRole } from '@/types';

const JWT_SECRET: Secret = process.env.JWT_SECRET || 'your-secret-key';

export const authenticate = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        error: 'No token provided. Authorization header must be in format: Bearer <token>'
      });
      return;
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
    req.user = decoded;
    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      res.status(401).json({ success: false, error: 'Invalid token' });
      return;
    }
    if (error instanceof jwt.TokenExpiredError) {
      res.status(401).json({ success: false, error: 'Token expired' });
      return;
    }
    res.status(500).json({ success: false, error: 'Authentication failed' });
  }
};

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

export const generateToken = (payload: JWTPayload): string => {
  const options: SignOptions = { expiresIn: (process.env.JWT_EXPIRE || '1h') as any };
  return jwt.sign(payload as object, JWT_SECRET, options);
};

export const generateRefreshToken = (payload: JWTPayload): string => {
  const options: SignOptions = { expiresIn: (process.env.JWT_REFRESH_EXPIRE || '7d') as any };
  return jwt.sign(payload as object, JWT_SECRET, options);
};
