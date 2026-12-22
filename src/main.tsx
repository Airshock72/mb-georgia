import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from 'src/App'
import 'src/assets/styles/index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root')

const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// 404.html answers for every unknown URL, so its markup may not match the URL's language.
const isStatic = root.firstElementChild !== null && !root.querySelector('[data-not-found]')
if (isStatic) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
