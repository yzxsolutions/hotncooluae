import { BranchDirectory } from '../components/BranchDirectory'
import { CorporateOffice } from '../components/CorporateOffice'
import { branches } from '../lib/locations'
import { orderAction } from '../lib/ordering'
import { pages } from '../config/pages'
import { VisitUs } from '../sections/VisitUs'
import { Photo } from '../components/Photo'

export function Contact() {
  const byPhone = orderAction().kind === 'phone'
  return (
    <>
      <VisitUs heading="h1" title="Contact us" />
      {branches.length > 0 && (
        <section aria-labelledby="branches-title" className="section-y">
          <div className="wrap">
            <h2 id="branches-title" className="display mb-10 text-title lg:mb-14">Our branches</h2>
            <BranchDirectory />
          </div>
        </section>
      )}
      <section className="md:grid md:grid-cols-2">
        <div className="settle min-h-80 overflow-hidden bg-navy-deep">
          <Photo name="chai" sizes="(width >= 48rem) 50vw, 100vw" focus="50% 60%" className="size-full object-cover md:max-h-[44rem]" />
        </div>
        <div className="flex flex-col justify-center px-(--gutter) py-16">
          <h2 className="display text-title">How to order</h2>
          <ol className="mt-8 max-w-lg list-decimal space-y-4 ps-6 text-lead marker:font-bold marker:text-red">
            <li>Choose from <a className="link" href={pages.menu.path}>the menu</a>, or check <a className="link" href={pages.offers.path}>today’s offers</a>.</li>
            <li>{byPhone ? 'Call us with your order. We will confirm what is ready and what it costs.' : 'Send us your order. We will confirm what is ready and what it costs.'}</li>
            <li>Tell us about any allergies before you order, so the kitchen can advise you.</li>
          </ol>
          <p className="mt-8"><a className="link font-semibold" href={pages.faq.path}>See common questions</a></p>
        </div>
      </section>
      <CorporateOffice />
    </>
  )
}
