import { ResultSetHeader, RowDataPacket } from 'mysql2';
import pool from '@/config/database';
import { User, UserRole, UserDTO } from '@/types';
import bcrypt from 'bcrypt';
import { generateUUID } from '@/utils/helpers';

const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS || '12');

export const createUser = async (
  username: string,
  email: string,
  password: string,
  fullName?: string
): Promise<string> => {
  const id = generateUUID();
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

  await pool.execute<ResultSetHeader>(
    `INSERT INTO users (id, username, email, password_hash, role, full_name) 
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, username, email, passwordHash, UserRole.USER, fullName || null]
  );

  return id;
};

export const findUserByEmail = async (email: string): Promise<User | null> => {
  const [rows] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM users WHERE email = ?',
    [email]
  );
  return rows.length > 0 ? (rows[0] as User) : null;
};

export const findUserById = async (id: string): Promise<User | null> => {
  const [rows] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM users WHERE id = ?',
    [id]
  );
  return rows.length > 0 ? (rows[0] as User) : null;
};

export const findUserByUsername = async (username: string): Promise<User | null> => {
  const [rows] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM users WHERE username = ?',
    [username]
  );
  return rows.length > 0 ? (rows[0] as User) : null;
};

export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const toUserDTO = (user: User): UserDTO => {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    full_name: user.full_name,
    bio: user.bio,
    avatar_url: user.avatar_url,
    created_at: user.created_at
  };
};

export const updateUserRole = async (userId: string, role: UserRole): Promise<boolean> => {
  const [result] = await pool.execute<ResultSetHeader>(
    'UPDATE users SET role = ? WHERE id = ?',
    [role, userId]
  );
  return result.affectedRows > 0;
};

export const updateUserProfile = async (
  userId: string,
  updates: { full_name?: string; bio?: string; avatar_url?: string }
): Promise<boolean> => {
  const fields: string[] = [];
  const values: any[] = [];

  if (updates.full_name !== undefined) {
    fields.push('full_name = ?');
    values.push(updates.full_name);
  }
  if (updates.bio !== undefined) {
    fields.push('bio = ?');
    values.push(updates.bio);
  }
  if (updates.avatar_url !== undefined) {
    fields.push('avatar_url = ?');
    values.push(updates.avatar_url);
  }

  if (fields.length === 0) return false;

  values.push(userId);

  const [result] = await pool.execute<ResultSetHeader>(
    `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
    values
  );

  return result.affectedRows > 0;
};

export const getAllUsers = async (
  page: number = 1,
  limit: number = 20
): Promise<{ users: UserDTO[]; total: number }> => {
  const offset = (page - 1) * limit;

  const [users] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM users ORDER BY created_at DESC LIMIT ? OFFSET ?',
    [limit, offset]
  );

  const [countResult] = await pool.execute<RowDataPacket[]>(
    'SELECT COUNT(*) as total FROM users'
  );

  return {
    users: (users as User[]).map(toUserDTO),
    total: countResult[0].total
  };
};

export const getUserStats = async (userId: string) => {
  const [stats] = await pool.execute<RowDataPacket[]>(
    `SELECT 
      (SELECT COUNT(*) FROM posts WHERE author_id = ? AND status = 'published') as post_count,
      (SELECT COUNT(*) FROM follows WHERE following_id = ?) as follower_count,
      (SELECT COUNT(*) FROM follows WHERE follower_id = ?) as following_count
    `,
    [userId, userId, userId]
  );
  return stats[0];
};
