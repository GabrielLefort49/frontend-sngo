import apiConfig from "../config/api";
import { apiFetch } from "./api.service";
import type { Story } from "../types/story";
import type { StoryDetail } from "../types/story";

export function fetchStories(): Promise<Story[]> {
  return apiFetch<Story[]>(apiConfig.endpoints.stories.list);
}

export function fetchStoryDetail(
  storyId: number,
  token: string
): Promise<StoryDetail> {
  return apiFetch<StoryDetail>(
    apiConfig.endpoints.stories.detail(storyId),
    token
  );
}