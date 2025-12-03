import { RowDataPacket } from 'mysql2';
import pool from '@/config/database';
import { PostDTO, PostStatus } from '@/types';
import { mapAuthor, mapCategories } from './helpers';

export const getAllPosts = async (
  page: number = 1,
  limit: number = 10,
  filters: { status?: PostStatus; authorId?: string; categorySlug?: string } = {}
): Promise<{ posts: PostDTO[]; total: number }> => {
  const offset = (page - 1) * limit;
  const params: any[] = [];
  let whereClause = 'WHERE 1=1';

  if (filters.status) {
    whereClause += ' AND p.status = ?';
    params.push(filters.status);
  }

  if (filters.authorId) {
    whereClause += ' AND p.author_id = ?';
    params.push(filters.authorId);
  }

  if (filters.categorySlug) {
    whereClause += ' AND c.slug = ?';
    params.push(filters.categorySlug);
  }

  const query = `
    SELECT p.*, 
      u.id as author_uid, u.username, u.email, u.role, u.full_name, u.bio, u.avatar_url, u.created_at as author_created_at,
      GROUP_CONCAT(DISTINCT c.id) as category_ids,
      GROUP_CONCAT(DISTINCT c.name) as category_names,
      GROUP_CONCAT(DISTINCT c.slug) as category_slugs,
      GROUP_CONCAT(DISTINCT c.color) as category_colors
    FROM posts p
    JOIN users u ON p.author_id = u.id
    LEFT JOIN post_categories pc ON p.id = pc.post_id
    LEFT JOIN categories c ON pc.category_id = c.id
    ${whereClause}
    GROUP BY p.id
    ORDER BY p.created_at DESC
    LIMIT ${Number(limit)} OFFSET ${Number(offset)}
  `;

  const [rows] = await pool.execute<RowDataPacket[]>(query, params);

  // Get total count
  const countQuery = `
    SELECT COUNT(DISTINCT p.id) as total
    FROM posts p
    LEFT JOIN post_categories pc ON p.id = pc.post_id
    LEFT JOIN categories c ON pc.category_id = c.id
    ${whereClause}
  `;
  
  const [countResult] = await pool.execute<RowDataPacket[]>(countQuery, params);

  const posts = rows.map((row: any) => ({
    ...row,
    author: mapAuthor(row),
    categories: mapCategories(row)
  }));

  return {
    posts,
    total: countResult[0].total
  };
};
