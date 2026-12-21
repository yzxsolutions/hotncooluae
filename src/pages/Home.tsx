import { Campaigns } from '../sections/Campaigns'
import { ExploreMenu } from '../sections/ExploreMenu'
import { Favourites } from '../sections/Favourites'
import { GalleryPreview } from '../sections/GalleryPreview'
import { Hero } from '../sections/Hero'
import { Story } from '../sections/Story'
import { VisitUs } from '../sections/VisitUs'

export function Home() {
  return (
    <>
      <Hero />
      <ExploreMenu />
      <Favourites />
      <Campaigns />
      <Story />
      <GalleryPreview />
      <VisitUs />
    </>
  )
}
