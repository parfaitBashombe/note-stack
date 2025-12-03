import pool from '@/config/database';

export const deletePost = async (id: string): Promise<void> => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();

    // Delete post categories first (foreign key constraint)
    await connection.execute('DELETE FROM post_categories WHERE post_id = ?', [id]);

    // Delete the post
    await connection.execute('DELETE FROM posts WHERE id = ?', [id]);

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};
