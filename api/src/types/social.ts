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
