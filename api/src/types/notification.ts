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
