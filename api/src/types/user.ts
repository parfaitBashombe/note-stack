export enum UserRole {
  USER = 'user',
  WRITER = 'writer',
  MANAGER = 'manager',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  username: string;
  email: string;
  password_hash: string;
  role: UserRole;
  full_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface UserDTO {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  full_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  created_at: Date;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  full_name?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ChangeRoleRequest {
  role: UserRole;
}

export interface CreateUserDTO {
  username: string;
  email: string;
  password_hash: string;
  role?: UserRole;
  full_name?: string | null;
}

export interface UpdateUserDTO {
  full_name?: string;
  bio?: string;
  avatar_url?: string;
}

export interface UserStats {
  post_count: number;
  follower_count: number;
  following_count: number;
}

export interface JWTPayload {
  userId: string;
  email: string;
  role: UserRole;
}
