import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchStoryDetail } from "../services/stories.service";
import { fetchChapterComments } from "../services/comments.service";
import type { StoryDetailResponse } from "../types/story-detail";
import type { Chapter, Comment } from "../types";
import { useApiKey } from "../components/providers/ApiKeyContext";

function StoryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<StoryDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {key} = useApiKey();

  useEffect(() => {
    async function fetchData() {
      if (!id) {
        setError("Aucun ID d'histoire fourni");
        setLoading(false);
        return;
      }

      try {
        const storyData = await fetchStoryDetail(Number(id), key);

        // Pour chaque chapter, fetch les commentaires
        const chaptersWithComments = await Promise.all(
          storyData.chapters.map(async (chapter: Chapter) => {
            const comments: Comment[] = await fetchChapterComments(chapter.id);
            return { ...chapter, comments };
          })
        );

        setData({
          story: storyData.story,
          chapters: chaptersWithComments,
        });
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError("Erreur inconnue");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  if (loading) return <p>Chargement en cours...</p>;
  if (error) return <p>Erreur : {error}</p>;
  if (!data) return <p>Aucune histoire trouvée.</p>;

  const { story, chapters } = data;

  return (
    <>
      <h1>{story.title}</h1>
      <p>{story.summary}</p>

      {chapters.length > 0 ? (
        <div>
          <h2>Chapitres</h2>

          {chapters.map((chapter: Chapter) => (
            <div key={chapter.id} style={{ marginBottom: "2rem" }}>
              <h3>Chapitre {chapter.orderIndex}</h3>
              <p>{chapter.content}</p>

              {chapter.comments?.length ? (
                <div style={{ marginLeft: "1rem" }}>
                  <h4>Commentaires :</h4>
                  {chapter.comments.map((comment: Comment) => (
                    <p key={comment.id}>
                      <strong>{comment.user?.pseudo ?? "Anonyme"} :</strong>{" "}
                      {comment.content}
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      ) : (
        <p>Aucun chapitre pour cette histoire.</p>
      )}
    </>
  );
}

export default StoryDetailPage;