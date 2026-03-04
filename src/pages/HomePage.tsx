import { useEffect, useState } from "react"
import { fetchStories } from "../services/stories.service"

function HomePage() {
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
    <><h1>Story'N Go</h1><div>
      <div className="welcome-section">
      <h2>Bienvenue sur Story'N'Go !</h2>
      <p>Découvrez une plateforme de narration collaborative où
        les histoires prennent vie grâce à la créativité de chacun.
        Que vous soyez un conteur passionné ou un lecteur avide,
        Story'N'Go vous invite à explorer un univers d'histoires captivantes,
        à partager vos propres récits et à interagir avec une communauté de passionnés de narration.
        Plongez dans l'aventure dès aujourd'hui
        et laissez votre imagination s'envoler !</p>
      </div>
      <div className="image-section">
        <img src="https://cdn.freebiesupply.com/logos/large/2x/react-1-logo-png-transparent.png" alt="react" width="250px"/>
      </div>
    </div><div>
        <h2>Les dernières histoires </h2>
        <ul>
          {stories.map((story) => (
            <li key={story.id}>{story.title}</li>
          ))}
        </ul>
      </div></>
  )
}

export default HomePage