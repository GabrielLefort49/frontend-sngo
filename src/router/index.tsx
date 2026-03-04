import { createBrowserRouter } from "react-router-dom"
import { Outlet } from "react-router-dom"
import Header from "../components/Header"
import HomePage from "../pages/HomePage"
import LoginPage from "../pages/LoginPage"
import RegisterPage from "../pages/RegisterPage"
import StoriesListPage from "../pages/StoriesListPage"
import StoryDetailPage from "../pages/StoryDetailPage"

function Root() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  )
}


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "register", element: <RegisterPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "stories", element: <StoriesListPage /> },
      { path: "stories/:id", element: <StoryDetailPage /> } ,
    ],
  },
])