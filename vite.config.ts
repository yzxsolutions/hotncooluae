import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The site is served from the root of hotncoolcafe.com, so the base is "/".
// If you ever need to serve it from username.github.io/repo-name/ instead,
// the internal links in src/config/pages.ts must be prefixed as well.
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    copyPublicDir: !isSsrBuild,
  },
}))
