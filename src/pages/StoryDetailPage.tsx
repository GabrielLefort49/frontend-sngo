import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchStoryDetail } from "../services/stories.service";

function StoryDetailPage() {
    const { id } = useParams<{ id: string }>();
    const [story, setStory] = useState<Story | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchData() {
            if (!id) {
                setError("Aucun ID d'histoire fourni");
                setLoading(false);
                return;
            }

            try {
                const data = await fetchStoryDetail(Number(id));
                setStory(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [id]);

    if (loading) return <p>Chargement en cours...</p>
    if (error) return <p>Erreur : {error}</p>

    return (
        <>
            <h1>Détails de l'histoire</h1>
            <p>{story.title}</p>
            <p>{story.summary}</p>
        </>
    );
}
export default StoryDetailPage
    