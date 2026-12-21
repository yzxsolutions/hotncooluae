import { useSyncExternalStore } from 'react'
import { navPages, pages } from '../config/pages'
import { site } from '../config/site'
import { branchesByEmirate, office } from '../lib/locations'
import { whatsappLink } from '../lib/ordering'

const buildYear = new Date().getFullYear()
const never = () => () => {}

export function Footer() {
  // Built HTML carries the build year; the browser then corrects it, so the
  // line stays right in January without a new deployment.
  const year = useSyncExternalStore(never, () => new Date().getFullYear(), () => buildYear)
  const whatsapp = whatsappLink()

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
            {site.social.map((profile) => (
              <li key={profile.network}>
                <a className="link" href={profile.url} target="_blank" rel="noopener">{profile.network}: {profile.handle}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {branchesByEmirate.length > 0 && (
        <div className="wrap pb-14">
          <div className="rule grid grid-cols-2 gap-x-10 gap-y-9 border-t pt-8 lg:grid-cols-4">
            {branchesByEmirate.map((group) => (
              <div key={group.emirate}>
                <p className="dish text-item">{group.emirate}</p>
                <ul className="mt-2 space-y-2">
                  {group.branches.map((branch) => (
                    <li key={branch.id}>
                      <a href={`${pages.locations.path}#${branch.id}`} className="inline-block pt-1 hover:underline hover:underline-offset-4">{branch.name}</a>
                      <a href={`tel:${branch.phones[0].tel}`} className="block w-fit py-1 text-[0.9375rem] tabular-nums text-(--muted) hover:underline hover:underline-offset-4">{branch.phones[0].display}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {office && (
              <div>
                <p className="dish text-item">Corporate office</p>
                <address className="mt-3 text-[0.9375rem] leading-normal text-(--muted)">{office.street}, {office.area}, {office.emirate}</address>
                <a href={`tel:${office.phones[0].tel}`} className="block w-fit py-1.5 text-[0.9375rem] tabular-nums text-(--muted) hover:underline hover:underline-offset-4">{office.phones[0].display}</a>
              </div>
            )}
          </div>
        </div>
      )}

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
