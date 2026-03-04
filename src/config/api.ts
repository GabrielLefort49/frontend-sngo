
const API_BASE_URL = import.meta.env.DEV ? '/api' : import.meta.env.VITE_API_URL;    

export const apiConfig = {
  baseURL: API_BASE_URL,
  
  endpoints: {
    auth: {
      login: `${API_BASE_URL}/auth/login`,
      register: `${API_BASE_URL}/auth/register`,
      logout: `${API_BASE_URL}/auth/logout`,
    },
    stories: {
      list: `${API_BASE_URL}/stories`,
      detail: (id: number) => `${API_BASE_URL}/stories/${id}`,
      create: `${API_BASE_URL}/stories`,
      update: (id: number) => `${API_BASE_URL}/stories/${id}`,
      delete: (id: number) => `${API_BASE_URL}/stories/${id}`,
    },
    chapters: {
      list: (storyId: number) => `${API_BASE_URL}/stories/${storyId}/chapters`,
      detail: (storyId: number, chapterId: number) => `${API_BASE_URL}/stories/${storyId}/chapters/${chapterId}`,
      create: (storyId: number) => `${API_BASE_URL}/stories/${storyId}/chapters`,
      update: (storyId: number, chapterId: number) => `${API_BASE_URL}/stories/${storyId}/chapters/${chapterId}`,
      delete: (storyId: number, chapterId: number) => `${API_BASE_URL}/stories/${storyId}/chapters/${chapterId}`,
    },
    comments: {
      list: (chapterId: number) => `${API_BASE_URL}/chapters/${chapterId}/comments`,
      create: (chapterId: number) => `${API_BASE_URL}/chapters/${chapterId}/comments`,
      delete: (commentId: number) => `${API_BASE_URL}/comments/${commentId}`,
    },
  },
};

export default apiConfig;