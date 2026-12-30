import { useState } from 'react'
import { GalleryGrid } from '../components/GalleryGrid'
import { gallery } from '../data/gallery'
import { photos } from '../data/photos'

const groups = ['All', ...new Set(gallery.map((item) => item.group))]
const credits = [...new Map(Object.values(photos).map((photo) => [photo.credit.url, photo])).values()]

export function Gallery() {
  const [group, setGroup] = useState('All')
  return (
    <div className="wrap pt-12 pb-(--section) lg:pt-20">
      <h1 className="display text-hero">Gallery</h1>
      <div role="group" aria-label="Filter photos" className="mt-6 mb-8 flex flex-wrap gap-6">
        {groups.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={group === name}
            onClick={() => setGroup(name)}
            className="min-h-11 border-b-3 border-transparent text-lead hover:border-steel aria-pressed:border-red aria-pressed:font-semibold"
          >
            {name}
          </button>
        ))}
      </div>
      <GalleryGrid key={group} headingLevel="h2" items={gallery.filter((item) => group === 'All' || item.group === group)} />

      <div className="mt-12 max-w-3xl text-[0.9375rem] text-ink-soft">
        <p>Photographs are serving suggestions, not pictures of our branches. Your plate may be arranged differently.</p>
        <details className="mt-3">
          <summary className="link inline-block cursor-pointer py-2">Photography credits</summary>
          <ul className="mt-3 space-y-1.5">
            {credits.map(({ alt, credit }) => (
              <li key={credit.url}>
                <a className="link" href={credit.url} target="_blank" rel="noopener">{alt}</a>. {credit.author && `${credit.author}, `}{credit.source}, {credit.licence}.
              </li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  )
}
