// User roles enum
export enum UserRole {
  USER = 'user',
  WRITER = 'writer',
  MANAGER = 'manager',
  ADMIN = 'admin'
}

// Post status enum
export enum PostStatus {
  DRAFT = 'draft',
  PENDING_APPROVAL = 'pending_approval',
  REJECTED = 'rejected',
  PUBLISHED = 'published',
  ARCHIVED = 'archived'
}

// Writer request status
export enum WriterRequestStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

// Notification types
export enum NotificationType {
  POST_APPROVED = 'post_approved',
  POST_REJECTED = 'post_rejected',
  WRITER_APPROVED = 'writer_approved',
  WRITER_REJECTED = 'writer_rejected',
  ROLE_CHANGED = 'role_changed',
  NEW_FOLLOWER = 'new_follower',
  NEW_POST_FROM_FOLLOWED = 'new_post_from_followed',
  COMMENT_ON_POST = 'comment_on_post',
  REPLY_TO_COMMENT = 'reply_to_comment'
}

// Database models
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

export interface Post {
  id: string;
  author_id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  cover_image_url: string | null;
  status: PostStatus;
  rejection_reason: string | null;
  view_count: number;
  submitted_at: Date | null;
  approved_at: Date | null;
  published_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  color: string | null;
  created_at: Date;
}

export interface PostCategory {
  id: string;
  post_id: string;
  category_id: string;
  created_at: Date;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  parent_comment_id: string | null;
  content: string;
  created_at: Date;
  updated_at: Date;
}

export interface Like {
  id: string;
  user_id: string;
  post_id: string;
  created_at: Date;
}

export interface Follow {
  id: string;
  follower_id: string;
  following_id: string;
  created_at: Date;
}

export interface WriterRequest {
  id: string;
  user_id: string;
  request_message: string;
  status: WriterRequestStatus;
  admin_feedback: string | null;
  reviewed_by: string | null;
  reviewed_at: Date | null;
  created_at: Date;
}

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  title: string;
  message: string;
  link_url: string | null;
  is_read: boolean;
  created_at: Date;
}

export interface NewsletterSubscription {
  id: string;
  user_id: string;
  is_active: boolean;
  subscribed_at: Date;
  unsubscribed_at: Date | null;
}

// DTOs (Data Transfer Objects) - What we send to clients (without sensitive data)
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

export interface PostDTO extends Omit<Post, 'rejection_reason'> {
  author?: UserDTO;
  categories?: Category[];
  like_count?: number;
  comment_count?: number;
  is_liked?: boolean;
}

// Request payloads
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

export interface CreatePostRequest {
  title: string;
  content: string;
  excerpt?: string;
  cover_image_url?: string;
  category_ids?: string[];
}

export interface UpdatePostRequest {
  title?: string;
  content?: string;
  excerpt?: string;
  cover_image_url?: string;
  category_ids?: string[];
}

export interface CreateCommentRequest {
  post_id: string;
  content: string;
  parent_comment_id?: string;
}

export interface WriterRequestPayload {
  request_message: string;
}

export interface ChangeRoleRequest {
  role: UserRole;
}

// JWT Payload
export interface JWTPayload {
  userId: string;
  email: string;
  role: UserRole;
}

// Express Request extension
declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}

// API Response wrapper
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

// Pagination
export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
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
