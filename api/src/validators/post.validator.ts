import { z } from 'zod';

const params = {
  params: z.object({
    id: z.string({ required_error: 'Post ID is required' }).uuid('Invalid Post ID'),
  }),
};

const slugParams = {
  params: z.object({
    slug: z.string({ required_error: 'Slug is required' }),
  }),
};

export const createPostSchema = z.object({
  body: z.object({
    title: z.string({ required_error: 'Title is required' })
      .min(3, 'Title must be at least 3 characters')
      .max(200, 'Title must not exceed 200 characters'),
    content: z.string({ required_error: 'Content is required' })
      .min(10, 'Content must be at least 10 characters'),
    excerpt: z.string()
      .max(500, 'Excerpt must not exceed 500 characters')
      .optional(),
    cover_image_url: z.string().url('Invalid image URL').optional(),
    category_ids: z.array(z.string().uuid('Invalid category ID')).optional(),
  }),
});

export const updatePostSchema = z.object({
  ...params,
  body: z.object({
    title: z.string()
      .min(3, 'Title must be at least 3 characters')
      .max(200, 'Title must not exceed 200 characters')
      .optional(),
    content: z.string()
      .min(10, 'Content must be at least 10 characters')
      .optional(),
    excerpt: z.string()
      .max(500, 'Excerpt must not exceed 500 characters')
      .optional(),
    cover_image_url: z.string().url('Invalid image URL').optional(),
    category_ids: z.array(z.string().uuid('Invalid category ID')).optional(),
  }),
});

export const getPostSchema = z.object({
  ...params,
});

export const getPostBySlugSchema = z.object({
  ...slugParams,
});

export const submitForApprovalSchema = z.object({
  ...params,
});

export const rejectPostSchema = z.object({
  ...params,
  body: z.object({
    reason: z.string({ required_error: 'Rejection reason is required' })
      .min(10, 'Rejection reason must be at least 10 characters')
      .max(500, 'Rejection reason must not exceed 500 characters'),
  }),
});

export const approvePostSchema = z.object({
  ...params,
});

export type CreatePostInput = z.infer<typeof createPostSchema>['body'];
export type UpdatePostInput = z.infer<typeof updatePostSchema>['body'];
export type RejectPostInput = z.infer<typeof rejectPostSchema>['body'];
