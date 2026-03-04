import apiConfig from "../config/api";
import type { Comment } from "../types/comment";

export async function fetchChapterComments(chapterId: number): Promise<Comment[]> {
  const url = apiConfig.endpoints.comments.list(chapterId);
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
  });
  if (!response.ok) {
    const text = await response.text().catch(() => "<no body>");
    throw new Error(`Erreur (${response.status}) : ${text}`);
  }
  return response.json();
}