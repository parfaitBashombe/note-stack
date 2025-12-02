import { Request, Response } from 'express';
import { updateCategory } from '@/models/category.model';
import { UpdateCategoryInput } from '@/validators/category.validator';

export const update = async (
  req: Request<{ id: string }, {}, UpdateCategoryInput>,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const category = await updateCategory(id, req.body);

    if (!category) {
      res.status(404).json({
        success: false,
        error: 'Category not found',
      });
      return;
    }

    res.json({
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
      error: 'Failed to update category',
    });
  }
};
