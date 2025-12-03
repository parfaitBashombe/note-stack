import { ResultSetHeader, RowDataPacket } from 'mysql2';
import pool from '@/config/database';
import { Post, PostStatus } from '@/types';

export const submitPostForApproval = async (id: string): Promise<Post> => {
  await pool.execute<ResultSetHeader>(
    `UPDATE posts 
     SET status = ?, submitted_at = NOW(), updated_at = NOW() 
     WHERE id = ?`,
    [PostStatus.PENDING_APPROVAL, id]
  );

  const [rows] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM posts WHERE id = ?',
    [id]
  );

  return rows[0] as Post;
};
