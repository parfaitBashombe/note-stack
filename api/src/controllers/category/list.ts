import { Request, Response } from 'express';
import { getAllCategories } from '@/models/category.model';

export const list = async (_req: Request, res: Response): Promise<void> => {
  try {
    const categories = await getAllCategories();
    res.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch categories',
    });
  }
};
