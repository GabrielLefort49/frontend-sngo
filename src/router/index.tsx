import { createBrowserRouter } from "react-router-dom"
import { Outlet } from "react-router-dom"
import Header from "../components/Header"
import HomePage from "../pages/HomePage"
import LoginPage from "../pages/LoginPage"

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
      { path: "login", element: <LoginPage /> },
    ],
  },
])