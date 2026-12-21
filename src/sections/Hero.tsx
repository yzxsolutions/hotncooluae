import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { OrderButton } from '../components/OrderButton'
import { Photo } from '../components/Photo'
import { heroSlides, type Tone } from '../data/offers'

const fields: Record<Tone, string> = { hot: 'field-hot', cool: 'field-cool', paper: 'field-paper' }

export function Hero() {
  const [index, setIndex] = useState(0)
  // The first banner is painted straight away; only later changes fade.
  const [moved, setMoved] = useState(false)
  const slide = heroSlides[index]
  const fade = moved ? 'fade-in' : ''

  const go = (next: number) => {
    setMoved(true)
    setIndex((next + heroSlides.length) % heroSlides.length)
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="grid grid-cols-1 lg:h-[clamp(36rem,calc(100svh-var(--header-h)),56rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    >
      <div className="relative h-[36svh] min-h-64 overflow-hidden bg-navy-deep lg:order-2 lg:h-full">
        <Photo
          key={slide.id}
          name={slide.photo}
          focus={slide.focus}
          sizes="(width >= 64rem) 56vw, 100vw"
          priority
          className={`size-full object-cover ${fade}`}
        />
      </div>

      <div className={`${fields[slide.tone]} flex flex-col justify-between gap-8 px-(--gutter) pt-9 pb-7 transition-colors duration-300 lg:pt-[clamp(2.5rem,9svh,7rem)]`}>
        <div key={slide.id} aria-live="polite" className={fade}>
          <h1 className="display text-hero lg:text-[clamp(4rem,7.6vw,9.5rem)]">
            {slide.headline.map((line) => <span key={line} className="block">{line}</span>)}
          </h1>
          <p className="mt-6 max-w-md text-lead lg:mt-8">{slide.text}</p>
          <div className="mt-8 flex flex-wrap gap-2.5 sm:gap-3">
            <a href={slide.primary.href} className="btn">{slide.primary.label}</a>
            <OrderButton className="btn btn-line" />
          </div>
        </div>

        <div className="rule flex items-center justify-between gap-4 border-t pt-4">
          <div className="flex gap-5 sm:gap-7">
            {heroSlides.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={i === index}
                onClick={() => go(i)}
                className="min-h-11 border-b-2 border-transparent text-[0.9375rem] hover:border-(--line) aria-pressed:border-current aria-pressed:font-semibold"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="-me-3 hidden sm:flex">
            <button type="button" aria-label="Previous banner" onClick={() => go(index - 1)} className="grid size-11 place-items-center hover:bg-(--line)">
              <ArrowLeft size={20} aria-hidden className="rtl:rotate-180" />
            </button>
            <button type="button" aria-label="Next banner" onClick={() => go(index + 1)} className="grid size-11 place-items-center hover:bg-(--line)">
              <ArrowRight size={20} aria-hidden className="rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
