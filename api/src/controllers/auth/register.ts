import { Request, Response } from 'express';
import { createUser, findUserByEmail, findUserByUsername, toUserDTO } from '@/models/user.model';
import { generateToken, generateRefreshToken } from '@/middleware/auth';
import { RegisterRequest, JWTPayload } from '@/types';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, email, password, full_name }: RegisterRequest = req.body;

    const existingEmail = await findUserByEmail(email);
    if (existingEmail) {
      res.status(400).json({ success: false, error: 'Email already registered' });
      return;
    }

    const existingUsername = await findUserByUsername(username);
    if (existingUsername) {
      res.status(400).json({ success: false, error: 'Username already taken' });
      return;
    }

    await createUser(username, email, password, full_name);
    const user = await findUserByEmail(email);
    
    if (!user) throw new Error('User creation failed');

    const tokenPayload: JWTPayload = {
      userId: user.id,
      email: user.email,
      role: user.role
    };

    const token = generateToken(tokenPayload);
    const refreshToken = generateRefreshToken(tokenPayload);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: toUserDTO(user),
        token,
        refreshToken
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, error: 'Registration failed' });
  }
};
