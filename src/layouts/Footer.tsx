import { useSyncExternalStore } from 'react'
import { navPages, pages } from '../config/pages'
import { site } from '../config/site'
import { branches } from '../data/branches'
import { whatsappLink } from '../lib/ordering'

const buildYear = new Date().getFullYear()
const never = () => () => {}

export function Footer() {
  // Built HTML carries the build year; the browser then corrects it, so the
  // line stays right in January without a new deployment.
  const year = useSyncExternalStore(never, () => new Date().getFullYear(), () => buildYear)
  const whatsapp = whatsappLink()
  const addresses = branches.filter((branch) => branch.address)

  return (
    <footer className="field-cool">
      <div className="wrap grid gap-x-10 gap-y-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-5">
          <img src="/images/brand/hotncool-emblem.svg" alt={`${site.name} logo`} width={519} height={548} loading="lazy" className="h-32 w-auto" />
          <p className="mt-6 max-w-sm text-(--muted)">{site.description}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="columns-2 gap-8 md:columns-1">
            {[...navPages, pages.privacy].map((page) => (
              <li key={page.path}>
                <a href={page.path} className="inline-block py-1.5 hover:underline hover:underline-offset-4">
                  {page.nav ?? 'Privacy Policy'}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="font-semibold">Call to order</p>
          <a href={site.phone.href} className="display mt-2 inline-block py-1 text-heading hover:underline hover:decoration-3 hover:underline-offset-6">
            {site.phone.display}
          </a>
          <ul className="mt-4 space-y-2 text-(--muted)">
            {whatsapp && <li><a className="link" href={whatsapp} target="_blank" rel="noopener">WhatsApp us</a></li>}
            {site.email && <li><a className="link" href={`mailto:${site.email}`}>{site.email}</a></li>}
            {addresses.map((branch) => (
              <li key={branch.id}>{branch.name}: {branch.address!.street}, {branch.address!.city}</li>
            ))}
            {site.social.map((profile) => (
              <li key={profile.network}>
                <a className="link" href={profile.url} target="_blank" rel="noopener">{profile.network}: {profile.handle}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap">
        <div className="rule flex flex-col gap-2 border-t py-6 text-sm text-(--muted) sm:flex-row sm:justify-between">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <p>
            Designed & Developed by{' '}
            <a className="link" href={site.developer.url} target="_blank" rel="noopener">{site.developer.name}</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
