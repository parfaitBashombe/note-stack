import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { JWTPayload } from '@/types';

const JWT_SECRET: Secret = process.env.JWT_SECRET || 'your-secret-key';

export const generateToken = (payload: JWTPayload): string => {
  const options: SignOptions = { expiresIn: (process.env.JWT_EXPIRE || '1h') as any };
  return jwt.sign(payload as object, JWT_SECRET, options);
};

export const generateRefreshToken = (payload: JWTPayload): string => {
  const options: SignOptions = { expiresIn: (process.env.JWT_REFRESH_EXPIRE || '7d') as any };
  return jwt.sign(payload as object, JWT_SECRET, options);
};
