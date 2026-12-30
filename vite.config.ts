import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { allBranches, corporateOffice, type Place } from './src/data/branches'

// The site is served from the root of hotncool.ae, so the base is "/".
// If you ever need to serve it from username.github.io/repo-name/ instead,
// the internal links in src/config/pages.ts must be prefixed as well.
export default defineConfig(({ command, isSsrBuild }) => {
  // Places management has not confirmed appear only while developing and in
  // `npm run preview:unconfirmed`. They never reach the files of a normal build.
  const showUnconfirmed = command === 'serve' || process.env.VITE_SHOW_UNCONFIRMED === 'true'
  const isVisible = (place: Place) => place.confirmed || showUnconfirmed

  return {
    base: '/',
    plugins: [react(), tailwindcss()],
    define: {
      // Lets the browser first show what the built HTML shows, then update it.
      __BUILD_DAY__: JSON.stringify(new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dubai' })),
      __BRANCHES__: JSON.stringify(allBranches.filter(isVisible)),
      __OFFICE__: JSON.stringify(isVisible(corporateOffice) ? corporateOffice : null),
    },
    build: {
      target: 'es2022',
      copyPublicDir: !isSsrBuild,
    },
  }
})
