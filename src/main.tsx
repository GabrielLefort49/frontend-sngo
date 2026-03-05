import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './config/api'
import App from './App'
import { ApiKeyProvider } from './components/providers/ApiKeyProvider'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ApiKeyProvider>
      <App />
    </ApiKeyProvider>
  </StrictMode>,
)
