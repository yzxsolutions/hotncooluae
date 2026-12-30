import { OrderButton } from '../components/OrderButton'
import { Questions } from '../components/Questions'
import { pages } from '../config/pages'
import { faq } from '../data/faq'

export function Faq() {
  return (
    <>
      <div className="wrap pt-12 lg:pt-20">
        <h1 className="display text-hero">Common questions</h1>
        <p className="mt-6 max-w-2xl text-lead text-ink-soft">Opening hours, prices and how to order from Hot N Cool in Dubai, Sharjah and Ajman.</p>
      </div>

      {faq.map((group) => (
        <section key={group.id} aria-labelledby={group.id} className="wrap grid gap-x-10 gap-y-8 pt-(--section) lg:grid-cols-12">
          <h2 id={group.id} className="display text-title lg:col-span-4">{group.title}</h2>
          <Questions items={group.questions} className="lg:col-span-8" />
        </section>
      ))}

      <section className="wrap section-y flex flex-wrap items-center justify-between gap-8">
        <h2 className="display text-title">Something else?</h2>
        <div className="flex flex-wrap gap-3">
          <OrderButton />
          <a href={pages.contact.path} className="btn btn-line">Contact us</a>
        </div>
      </section>
    </>
  )
}
