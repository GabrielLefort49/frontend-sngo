// in development we always hit the local proxy so the browser never sees a
// different origin. Vite sets `import.meta.env.DEV` during `npm run dev`.
//
// WARNING: if you keep `VITE_API_URL` defined in `.env` the proxy will be
// bypassed because the code will build a full URL (`http://localhost:8081/...`).
// either remove/comment that variable or only set it for production builds.
const API_BASE_URL = import.meta.env.DEV
  ? '/api'                           // use vite proxy during dev
  : import.meta.env.VITE_API_URL;    // real host in production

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
      // detail was previously a value; make sure to call it as a function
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
