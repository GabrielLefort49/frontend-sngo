import { useEffect, useState } from "react"
import { fetchStories } from "../services/stories.service"

function StoriesListPage() {
  const [stories, setStories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await fetchStories()
        setStories(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <p>Chargement en cours...</p>
  if (error) return <p> Une erreur s'est produite lors du chargement des histoires.</p>

  return (
    <><h1>Story'N Go</h1>
        <h2>Les dernières histoires </h2>
        <ul>
          {stories.map((story) => (
            <li key={story.id}><a href={`/stories/${story.id}`}>{story.title}</a></li>
          ))}
        </ul>
    </>
  )
}

export default StoriesListPage