import { GalleryGrid } from '../components/GalleryGrid'
import { pages } from '../config/pages'
import { gallery } from '../data/gallery'

export function GalleryPreview() {
  return (
    <section aria-labelledby="gallery-title" className="section-y bg-white">
      <div className="wrap">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 lg:mb-12">
          <h2 id="gallery-title" className="display text-title">Come hungry</h2>
          <a href={pages.gallery.path} className="link font-semibold">Open the gallery</a>
        </div>
        <GalleryGrid items={gallery.filter((item) => item.onHome)} />
      </div>
    </section>
  )
}
