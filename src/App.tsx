import type { ComponentType } from 'react'
import { pageIdFromPath, pages, type PageId } from './config/pages'
import { Layout } from './layouts/Layout'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Gallery } from './pages/Gallery'
import { Home } from './pages/Home'
import { Locations } from './pages/Locations'
import { MenuPage } from './pages/MenuPage'
import { NotFound } from './pages/NotFound'
import { Offers } from './pages/Offers'
import { Privacy } from './pages/Privacy'

const views: Record<PageId, ComponentType> = {
  home: Home,
  menu: MenuPage,
  about: About,
  offers: Offers,
  locations: Locations,
  gallery: Gallery,
  contact: Contact,
  privacy: Privacy,
  notFound: NotFound,
}

export function App({ path }: { path: string }) {
  const id = pageIdFromPath(path)
  const View = views[id]
  return (
    <Layout path={pages[id].path}>
      <View />
    </Layout>
  )
}
