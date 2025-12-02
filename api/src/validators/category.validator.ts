import { z } from 'zod';

const params = {
  params: z.object({
    id: z.string({ required_error: 'Category ID is required' }).uuid('Invalid Category ID'),
  }),
};

const slugParams = {
  params: z.object({
    slug: z.string({ required_error: 'Slug is required' }),
  }),
};

export const createCategorySchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Name is required' })
      .min(2, 'Name must be at least 2 characters')
      .max(100, 'Name must not exceed 100 characters'),
    description: z.string().optional(),
    color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color code').optional(),
  }),
});

export const updateCategorySchema = z.object({
  ...params,
  body: z.object({
    name: z.string()
      .min(2, 'Name must be at least 2 characters')
      .max(100, 'Name must not exceed 100 characters')
      .optional(),
    description: z.string().optional(),
    color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color code').optional(),
  }),
});

export const getCategorySchema = z.object({
  ...params,
});

export const getCategoryBySlugSchema = z.object({
  ...slugParams,
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>['body'];
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>['body'];
