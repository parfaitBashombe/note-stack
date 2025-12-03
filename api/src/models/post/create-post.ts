import { ResultSetHeader, RowDataPacket } from 'mysql2';
import pool from '@/config/database';
import { Post, PostStatus, CreatePostRequest } from '@/types';
import { generateUUID, generateSlug } from '@/utils/helpers';

export const createPost = async (
  authorId: string,
  data: CreatePostRequest
): Promise<Post> => {
  const id = generateUUID();
  const slug = generateSlug(data.title);
  
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();

    // Insert post
    await connection.execute<ResultSetHeader>(
      `INSERT INTO posts (
        id, author_id, title, slug, content, excerpt, cover_image_url, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, 
        authorId, 
        data.title, 
        slug, 
        data.content, 
        data.excerpt || null, 
        data.cover_image_url || null,
        PostStatus.DRAFT
      ]
    );

    // Insert categories if provided
    if (data.category_ids && data.category_ids.length > 0) {
      const categoryValues = data.category_ids.map(catId => [generateUUID(), id, catId]);
      const flattenedValues = categoryValues.flat();
      const placeholders = categoryValues.map(() => '(?, ?, ?)').join(', ');
      
      await connection.execute(
        `INSERT INTO post_categories (id, post_id, category_id) VALUES ${placeholders}`,
        flattenedValues
      );
    }

    await connection.commit();

    const [rows] = await connection.execute<RowDataPacket[]>(
      'SELECT * FROM posts WHERE id = ?',
      [id]
    );

    return rows[0] as Post;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};
