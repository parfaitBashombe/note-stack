import { Request, Response } from 'express';
import { generateToken, generateRefreshToken } from '@/middleware/auth';
import { JWTPayload } from '@/types';

export const refreshToken = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, error: 'Not authenticated' });
      return;
    }

    const tokenPayload: JWTPayload = {
      userId: req.user.userId,
      email: req.user.email,
      role: req.user.role
    };

    const newToken = generateToken(tokenPayload);
    const newRefreshToken = generateRefreshToken(tokenPayload);

    res.status(200).json({
      success: true,
      data: {
        token: newToken,
        refreshToken: newRefreshToken
      }
    });
  } catch (error) {
    console.error('Refresh token error:', error);
    res.status(500).json({ success: false, error: 'Token refresh failed' });
  }
};
