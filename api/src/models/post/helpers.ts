import { UserDTO } from '@/types';

/**
 * Maps raw user data from database to UserDTO
 */
export const mapAuthor = (row: any): UserDTO => ({
  id: row.author_uid,
  username: row.username,
  email: row.email,
  role: row.role,
  full_name: row.full_name,
  bio: row.bio,
  avatar_url: row.avatar_url,
  created_at: row.author_created_at
});

/**
 * Maps concatenated category data from database to array of categories
 */
export const mapCategories = (row: any) => {
  if (!row.category_ids) return [];
  
  return row.category_ids.split(',').map((id: string, index: number) => ({
    id,
    name: row.category_names.split(',')[index],
    slug: row.category_slugs.split(',')[index],
    color: row.category_colors.split(',')[index]
  }));
};
