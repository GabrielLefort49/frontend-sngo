import type { Chapter } from "./chapter";
import type { User } from "./user";

export interface Story {
  id: number;
  title: string;
  summary: string;
  created_at: string; 
  author_id: number;
  author?: User; 
  chapters?: Chapter[]; 
}

interface StoryDetail {
  id: number
  title: string
  summary: string
  chapters: Chapter[]
}