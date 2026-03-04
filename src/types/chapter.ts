import type { Vote } from "./vote";
import type { Comment } from "./comment";

export interface Chapter {
  id: number;
  story_id: number;
  content: string;
  order_index: number;
  is_anonymous: boolean;
  vote_threshold: number;
  char_limit: number;
  created_at: string; 
  votes?: Vote[]; 
  comments?: Comment[]; 
}