import { RowDataPacket } from 'mysql2';
import pool from '@/config/database';
import { PostDTO } from '@/types';
import { mapAuthor, mapCategories } from './helpers';

export const getPostBySlug = async (slug: string): Promise<PostDTO | null> => {
  const [rows] = await pool.execute<RowDataPacket[]>(
    `SELECT p.*, 
      u.id as author_uid, u.username, u.email, u.role, u.full_name, u.bio, u.avatar_url, u.created_at as author_created_at,
      GROUP_CONCAT(DISTINCT c.id) as category_ids,
      GROUP_CONCAT(DISTINCT c.name) as category_names,
      GROUP_CONCAT(DISTINCT c.slug) as category_slugs,
      GROUP_CONCAT(DISTINCT c.color) as category_colors
     FROM posts p
     JOIN users u ON p.author_id = u.id
     LEFT JOIN post_categories pc ON p.id = pc.post_id
     LEFT JOIN categories c ON pc.category_id = c.id
     WHERE p.slug = ?
     GROUP BY p.id`,
    [slug]
  );

  if (rows.length === 0) return null;

  const row = rows[0] as any;

  return {
    ...row,
    author: mapAuthor(row),
    categories: mapCategories(row)
  };
};
