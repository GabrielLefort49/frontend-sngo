import type { User } from "./user";

export interface Comment {
  id: number;
  content: string;
  user_id: number;
  chapter_id: number;
  created_at: string; 
  user?: User; 
}