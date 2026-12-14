import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import DogsPage from './pages/DogsPage'
import NewDogPage from './pages/NewDogPage'
import DogPage from './pages/DogPage'
import NotFoundPage from './pages/NotFoundPage'
import MainLayout from './layouts/MainLayout'
import FavoritesProvider from './context/FavoritesContext'

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <DogsPage />
      },
      {
        path: '/dogs/new',
        element: <NewDogPage />
      },
      {
        path: '/dogs/:id',
        element: <DogPage />
      },
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FavoritesProvider>
      <RouterProvider router={router} />
    </FavoritesProvider>
  </StrictMode>,
)
