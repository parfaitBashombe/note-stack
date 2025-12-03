import { ResultSetHeader, RowDataPacket } from 'mysql2';
import pool from '@/config/database';
import { Post, PostStatus } from '@/types';

export const rejectPost = async (id: string, reason: string): Promise<Post> => {
  await pool.execute<ResultSetHeader>(
    `UPDATE posts 
     SET status = ?, rejection_reason = ?, updated_at = NOW() 
     WHERE id = ?`,
    [PostStatus.REJECTED, reason, id]
  );

  const [rows] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM posts WHERE id = ?',
    [id]
  );

  return rows[0] as Post;
};
