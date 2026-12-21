import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { GalleryItem } from '../data/gallery'
import { Photo } from './Photo'

// Every photo is one or two cells of the same grid, so the shapes interlock.
const spans = { wide: 'col-span-2', tall: 'row-span-2', square: '' }

export function GalleryGrid({ items, headingLevel: Heading = 'h3' }: { items: GalleryItem[]; headingLevel?: 'h2' | 'h3' }) {
  const viewer = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  const current = open === null ? null : items[open]

  useEffect(() => {
    if (open !== null && !viewer.current?.open) viewer.current?.showModal()
  }, [open])

  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + items.length) % items.length))

  return (
    <>
      <ul className="grid auto-rows-[44vw] grid-flow-dense grid-cols-2 gap-2 md:auto-rows-[min(20vw,23rem)] md:grid-cols-4 md:gap-4">
        {items.map((item, i) => (
          <li key={item.photo} className={spans[item.shape]}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Enlarge photo: ${item.caption}`}
              className="photo-hover block size-full bg-navy-deep"
            >
              <Photo
                name={item.photo}
                sizes={item.shape === 'wide' ? '(width >= 48rem) 50vw, 100vw' : '(width >= 48rem) 25vw, 50vw'}
                className="size-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      { }
      <dialog
        ref={viewer}
        aria-label="Photo viewer"
        onClose={() => setOpen(null)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') step(1)
          if (event.key === 'ArrowLeft') step(-1)
        }}
        className="field-cool h-dvh w-screen bg-navy-deep"
      >
        {current && (
          <figure className="flex h-full flex-col">
            <div className="flex items-center justify-between px-(--gutter) py-3">
              <p className="tabular-nums" aria-live="polite">{open! + 1} of {items.length}</p>
              <button type="button" aria-label="Close photo viewer" onClick={() => viewer.current?.close()} className="-me-3 grid size-12 place-items-center hover:bg-(--line)">
                <X size={26} aria-hidden />
              </button>
            </div>
            <div className="min-h-0 flex-1 md:px-(--gutter)">
              <Photo key={current.photo} name={current.photo} sizes="100vw" priority className="fade-in size-full object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 px-(--gutter) py-4">
              <Heading className="dish text-item">{current.caption}</Heading>
              <span className="-me-3 flex">
                <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="grid size-12 place-items-center hover:bg-(--line)"><ChevronLeft size={26} aria-hidden className="rtl:rotate-180" /></button>
                <button type="button" aria-label="Next photo" onClick={() => step(1)} className="grid size-12 place-items-center hover:bg-(--line)"><ChevronRight size={26} aria-hidden className="rtl:rotate-180" /></button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}
