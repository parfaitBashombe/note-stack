import { RowDataPacket } from 'mysql2';
import pool from '@/config/database';
import { Post } from '@/types';
import { generateUUID, generateSlug } from '@/utils/helpers';

export const updatePost = async (
  id: string,
  data: { title?: string; content?: string; excerpt?: string; cover_image_url?: string; category_ids?: string[] }
): Promise<Post> => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();

    const updates: string[] = [];
    const values: any[] = [];

    if (data.title !== undefined) {
      updates.push('title = ?');
      values.push(data.title);
      // Update slug when title changes
      updates.push('slug = ?');
      values.push(generateSlug(data.title));
    }
    if (data.content !== undefined) {
      updates.push('content = ?');
      values.push(data.content);
    }
    if (data.excerpt !== undefined) {
      updates.push('excerpt = ?');
      values.push(data.excerpt);
    }
    if (data.cover_image_url !== undefined) {
      updates.push('cover_image_url = ?');
      values.push(data.cover_image_url);
    }

    if (updates.length > 0) {
      values.push(id);
      await connection.execute(
        `UPDATE posts SET ${updates.join(', ')}, updated_at = NOW() WHERE id = ?`,
        values
      );
    }

    // Update categories if provided
    if (data.category_ids !== undefined) {
      // Delete existing categories
      await connection.execute('DELETE FROM post_categories WHERE post_id = ?', [id]);

      // Insert new categories
      if (data.category_ids.length > 0) {
        const categoryValues = data.category_ids.map(catId => [generateUUID(), id, catId]);
        const flattenedValues = categoryValues.flat();
        const placeholders = categoryValues.map(() => '(?, ?, ?)').join(', ');
        
        await connection.execute(
          `INSERT INTO post_categories (id, post_id, category_id) VALUES ${placeholders}`,
          flattenedValues
        );
      }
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
