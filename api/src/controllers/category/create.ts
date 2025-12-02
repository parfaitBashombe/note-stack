import { Request, Response } from 'express';
import { createCategory } from '@/models/category.model';
import { CreateCategoryInput } from '@/validators/category.validator';

export const create = async (
  req: Request<{}, {}, CreateCategoryInput>,
  res: Response
): Promise<void> => {
  try {
    const { name, description, color } = req.body;
    const category = await createCategory(name, description, color);
    
    res.status(201).json({
      success: true,
      data: category,
    });
  } catch (error: any) {
    if (error.code === 'ER_DUP_ENTRY') {
      res.status(409).json({
        success: false,
        error: 'Category with this name already exists',
      });
      return;
    }
    res.status(500).json({
      success: false,
      error: 'Failed to create category',
    });
  }
};
