import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { routeFromPath } from './config/pages'
import { site } from './config/site'
import './styles/index.css'

const root = document.getElementById('root')!
const app = <App path={window.location.pathname} />

if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  // Development server only: built pages already contain their HTML.
  document.title = routeFromPath(window.location.pathname).title
  createRoot(root).render(app)
}

// Off, and never downloaded, until a measurement ID is set in src/config/site.ts.
if (site.analyticsId) void import('./lib/analytics').then(({ startAnalytics }) => startAnalytics())
