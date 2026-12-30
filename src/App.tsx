import type { ComponentType } from 'react'
import { routeFromPath, type PageId } from './config/pages'
import { Layout } from './layouts/Layout'
import { CurrentBranch } from './lib/ordering'
import { About } from './pages/About'
import { BranchPage } from './pages/BranchPage'
import { CategoryPage } from './pages/CategoryPage'
import { Contact } from './pages/Contact'
import { Faq } from './pages/Faq'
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
  faq: Faq,
  privacy: Privacy,
  notFound: NotFound,
}

export function App({ path }: { path: string }) {
  const route = routeFromPath(path)
  const View = route.id === 'branch' || route.id === 'category' ? null : views[route.id]
  return (
    <CurrentBranch value={route.branch}>
      <Layout path={route.path}>
        {View && <View />}
        {route.branch && <BranchPage branch={route.branch} />}
        {route.category && <CategoryPage category={route.category} />}
      </Layout>
    </CurrentBranch>
  )
}
