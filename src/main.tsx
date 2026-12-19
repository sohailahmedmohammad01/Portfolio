import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './premium.css'
import './light-theme.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The GitHub Pages build is pre-rendered; the dev server and other builds start empty.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
