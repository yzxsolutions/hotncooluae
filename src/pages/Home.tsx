import { Campaigns } from '../sections/Campaigns'
import { ExploreMenu } from '../sections/ExploreMenu'
import { Favourites } from '../sections/Favourites'
import { GalleryPreview } from '../sections/GalleryPreview'
import { Hero } from '../sections/Hero'
import { OurLocations } from '../sections/OurLocations'
import { Story } from '../sections/Story'

export function Home() {
  return (
    <>
      <Hero />
      <ExploreMenu />
      <Favourites />
      <Campaigns />
      <Story />
      <GalleryPreview />
      <OurLocations />
    </>
  )
}
