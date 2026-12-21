import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { pageIdFromPath, pages } from './config/pages'
import './styles/index.css'

const root = document.getElementById('root')!
const app = <App path={window.location.pathname} />

if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  // Development server only: built pages already contain their HTML.
  document.title = pages[pageIdFromPath(window.location.pathname)].title
  createRoot(root).render(app)
}
