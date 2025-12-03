import { ResultSetHeader, RowDataPacket } from 'mysql2';
import pool from '@/config/database';
import { Post, PostStatus } from '@/types';

export const approvePost = async (id: string): Promise<Post> => {
  await pool.execute<ResultSetHeader>(
    `UPDATE posts 
     SET status = ?, approved_at = NOW(), published_at = NOW(), updated_at = NOW() 
     WHERE id = ?`,
    [PostStatus.PUBLISHED, id]
  );

  const [rows] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM posts WHERE id = ?',
    [id]
  );

  return rows[0] as Post;
};
