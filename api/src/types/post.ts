import { UserDTO } from './user';
import { Category } from './category';

export enum PostStatus {
  DRAFT = 'draft',
  PENDING_APPROVAL = 'pending_approval',
  REJECTED = 'rejected',
  PUBLISHED = 'published',
  ARCHIVED = 'archived'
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

export interface PostCategory {
  id: string;
  post_id: string;
  category_id: string;
  created_at: Date;
}

export interface PostDTO extends Omit<Post, 'rejection_reason'> {
  author?: UserDTO;
  categories?: Category[];
  like_count?: number;
  comment_count?: number;
  is_liked?: boolean;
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
