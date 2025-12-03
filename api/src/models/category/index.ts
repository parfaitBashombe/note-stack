import { ResultSetHeader, RowDataPacket } from 'mysql2';
import pool from '@/config/database';
import { Category } from '@/types';
import { generateUUID, generateSlug } from '@/utils/helpers';

export const createCategory = async (
  name: string,
  description?: string,
  color?: string
): Promise<Category> => {
  const id = generateUUID();
  const slug = generateSlug(name);
  
  await pool.execute<ResultSetHeader>(
    'INSERT INTO categories (id, name, slug, description, color) VALUES (?, ?, ?, ?, ?)',
    [id, name, slug, description || null, color || null]
  );

  return {
    id,
    name,
    slug,
    description: description || null,
    color: color || null,
    created_at: new Date()
  };
};

export const getAllCategories = async (): Promise<Category[]> => {
  const [rows] = await pool.execute<RowDataPacket[]>('SELECT * FROM categories ORDER BY name ASC');
  return rows as Category[];
};

export const getCategoryById = async (id: string): Promise<Category | null> => {
  const [rows] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM categories WHERE id = ?',
    [id]
  );
  return (rows[0] as Category) || null;
};

export const getCategoryBySlug = async (slug: string): Promise<Category | null> => {
  const [rows] = await pool.execute<RowDataPacket[]>(
    'SELECT * FROM categories WHERE slug = ?',
    [slug]
  );
  return (rows[0] as Category) || null;
};

export const updateCategory = async (
  id: string,
  data: Partial<Pick<Category, 'name' | 'description' | 'color'>>
): Promise<Category | null> => {
  const updates: string[] = [];
  const values: any[] = [];

  if (data.name) {
    updates.push('name = ?');
    values.push(data.name);
    updates.push('slug = ?');
    values.push(generateSlug(data.name));
  }

  if (data.description !== undefined) {
    updates.push('description = ?');
    values.push(data.description);
  }

  if (data.color !== undefined) {
    updates.push('color = ?');
    values.push(data.color);
  }

  if (updates.length === 0) return getCategoryById(id);

  values.push(id);

  await pool.execute<ResultSetHeader>(
    `UPDATE categories SET ${updates.join(', ')} WHERE id = ?`,
    values
  );

  return getCategoryById(id);
};

export const deleteCategory = async (id: string): Promise<boolean> => {
  const [result] = await pool.execute<ResultSetHeader>(
    'DELETE FROM categories WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
};
