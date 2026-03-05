export async function apiFetch<T>(url: string, token?: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(token && {"Authorization": `Bearer ${token}`})
    },
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "<no body>");
    throw new Error(`Erreur (${response.status}) : ${text}`);
  }

  return response.json() as Promise<T>;
}