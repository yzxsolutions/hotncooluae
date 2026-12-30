import { OrderButton } from '../components/OrderButton'
import { Photo } from '../components/Photo'
import { pages } from '../config/pages'
import { site } from '../config/site'
import { whenWeAreOpen, whereWeAre } from '../lib/facts'
import { branches } from '../lib/locations'
import { Values } from '../sections/Story'

export function About() {
  return (
    <>
      <div className="wrap grid items-end gap-x-10 gap-y-10 pt-12 pb-(--section) md:grid-cols-12 lg:pt-20">
        <div className="md:col-span-8">
          <h1 className="display text-hero lg:text-[clamp(5rem,10vw,12rem)]">More Than Just a Meal.</h1>
          <p className="mt-8 max-w-2xl text-lead">{site.name} is a restaurant and cafeteria in the UAE, open since {site.founded}. We serve burgers, club sandwiches, shawarma, charcoal-grilled chicken, biriyani and fresh juices.{site.halal && ' All our food is halal.'}</p>
          {branches.length > 0 && (
            <p className="mt-4 max-w-2xl text-lead text-ink-soft">
              {whereWeAre} {whenWeAreOpen} <a href={pages.locations.path} className="link">Find your branch</a>
            </p>
          )}
        </div>
        <img
          src="/images/brand/hotncool-logo.svg"
          alt="Hot N Cool logo, with the name in English and Arabic"
          width={524}
          height={700}
          className="h-52 w-auto md:col-span-3 md:col-start-10 md:h-72 md:justify-self-end"
        />
      </div>

      <div className="settle h-[56vw] max-h-[44rem] overflow-hidden bg-navy-deep">
        <Photo name="grill-smoke" sizes="100vw" priority className="size-full object-cover" />
      </div>

      <section className="wrap section-y grid gap-x-10 gap-y-14 lg:grid-cols-12">
        <div className="space-y-6 text-[clamp(1.375rem,1.1rem+1.1vw,2.125rem)] leading-snug lg:col-span-7">
          <p>Our name is the whole idea. Hot is the charcoal grill, the burger and the toasted club sandwich. Cool is the fresh juice, the shake and the dessert that comes after.</p>
          <p>Put them on the same table and you have somewhere that works for a quick lunch, a family dinner or a tea on the way home, whether you grew up in Kerala, elsewhere in India, in Europe or in Africa.</p>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <div className="settle aspect-4/5 overflow-hidden bg-navy-deep">
            <Photo name="club-sandwich" sizes="(width >= 64rem) 32vw, 100vw" className="size-full object-cover" />
          </div>
        </div>
      </section>

      <section className="field-hot md:grid md:grid-cols-2">
        <div className="settle min-h-80 overflow-hidden md:order-2 md:h-full">
          <Photo name="burger-zinger" sizes="(width >= 48rem) 50vw, 100vw" className="size-full object-cover" />
        </div>
        <div className="flex flex-col justify-center px-(--gutter) py-16 lg:py-28">
          <h2 className="display text-title">How we cook</h2>
          <p className="mt-6 max-w-lg text-lead">To order, over high heat. The chicken goes over charcoal, so the smoke does some of the work.</p>
          <p className="mt-4 max-w-lg text-lead">Everything else is about timing. Fried chicken should crackle. Juice should be cold. Neither should wait.</p>
        </div>
      </section>

      <Values />

      <section className="wrap section-y flex flex-wrap items-center justify-between gap-8">
        <h2 className="display text-title">Come and eat</h2>
        <div className="flex flex-wrap gap-3">
          <a href={pages.menu.path} className="btn">Explore Our Menu</a>
          <OrderButton className="btn btn-line" />
        </div>
      </section>
    </>
  )
}
