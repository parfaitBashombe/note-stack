import { z } from 'zod';

const params = {
  params: z.object({
    id: z.string({ required_error: 'User ID is required' }).uuid('Invalid User ID'),
  }),
};

export const updateUserSchema = z.object({
  ...params,
  body: z.object({
    full_name: z.string().max(100, 'Full name must not exceed 100 characters').optional(),
    bio: z.string().max(500, 'Bio must not exceed 500 characters').optional(),
    avatar_url: z.string().url('Avatar URL must be a valid URL').optional(),
  }),
});

export const changeRoleSchema = z.object({
  ...params,
  body: z.object({
    role: z.enum(['user', 'writer', 'manager', 'admin'], {
      required_error: 'Role is required',
      invalid_type_error: 'Invalid role',
    }),
  }),
});

export const getUserSchema = z.object({
  ...params,
});

export const getUserByUsernameSchema = z.object({
  params: z.object({
    username: z.string({ required_error: 'Username is required' }),
  }),
});

export type UpdateUserInput = z.infer<typeof updateUserSchema>['body'];
export type ChangeRoleInput = z.infer<typeof changeRoleSchema>['body'];
