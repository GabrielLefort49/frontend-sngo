import apiConfig from "../config/api";

export async function fetchStories() {
  try {
    const url = apiConfig.endpoints.stories.list;
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    if (!response.ok) {
        const text = await response.text().catch(() => '<no body>');
        const message = `Erreur de récupération des histoires (${response.status}): ${text}`;
        throw new Error(message);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur de récupération des histoires:', error);
    throw error;
  }
}

export async function fetchStoryDetail(storyId: number) {
  try {
    const url = apiConfig.endpoints.stories.detail(storyId);
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!response.ok) {
      const text = await response.text().catch(() => '<no body>');
      throw new Error(`Erreur (${response.status}) lors du chargement de l'histoire : ${text}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Erreur de récupération des détails de l\'histoire:', error);
    throw error;
  }
}