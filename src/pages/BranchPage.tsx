import { BranchActions, PhoneNumbers } from '../components/BranchActions'
import { BranchHours } from '../components/BranchHours'
import { pages } from '../config/pages'
import type { Branch } from '../data/branches'
import { menu } from '../data/menu'
import { metresBetween, onMap } from '../lib/geo'
import { branches, branchPath, branchTitle } from '../lib/locations'

/** One restaurant: /locations/baniyas/ and so on. */
export function BranchPage({ branch }: { branch: Branch }) {
  const nearby = branch.nearby
    .map((place) => ({ ...place, metres: metresBetween(branch.position, place) }))
    .sort((a, b) => a.metres - b.metres)
  const others = branches
    .filter((other) => other.id !== branch.id)
    .sort((a, b) => Number(b.emirate === branch.emirate) - Number(a.emirate === branch.emirate))

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div className="px-(--gutter) pt-6 pb-14 lg:pt-8 lg:pb-20">
          <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-ink-soft">
            <ol className="flex flex-wrap gap-x-2">
              <li><a href={pages.home.path} className="link inline-block py-1">Home</a></li>
              <li><span aria-hidden className="me-2">/</span><a href={pages.locations.path} className="link inline-block py-1">Locations</a></li>
              <li aria-current="page" className="py-1"><span aria-hidden className="me-2">/</span>{branch.name}</li>
            </ol>
          </nav>

          <h1 className="display mt-8 text-hero lg:mt-12 lg:text-[clamp(4rem,7vw,8.5rem)]">{branchTitle(branch)}</h1>
          <p className="mt-6 max-w-xl text-lead text-ink-soft">{branch.about}</p>

          <div className="rule mt-8 grid gap-x-8 gap-y-5 border-t pt-6 sm:grid-cols-2">
            <address>
              {branch.street}<br />{[branch.area, branch.emirate].filter(Boolean).join(', ')}
            </address>
            <PhoneNumbers place={branch} />
            {branch.hours && <BranchHours hours={branch.hours} />}
          </div>
          <div className="mt-7"><BranchActions branch={branch} /></div>
          {!branch.hours && <p className="mt-5 text-sm text-ink-soft">Call before you set out to check today’s opening hours.</p>}

          <h2 className="dish mt-14 text-heading">What is nearby</h2>
          <ol className="mt-4">
            {nearby.map((place, i) => (
              <li key={place.name} className="rule flex items-baseline gap-4 border-t py-3.5">
                <span className="w-4 font-bold text-red tabular-nums">{i + 1}</span>
                <span className="flex-1">{place.name}</span>
                <span className="text-ink-soft tabular-nums">about {place.metres} m</span>
              </li>
            ))}
          </ol>
          <p className="rule border-t pt-3 text-sm text-ink-soft">Distances are in a straight line.</p>
        </div>

        <div className="field-cool">
          <div className="lg:sticky lg:top-(--header-h)">
            <div className="relative aspect-square overflow-hidden lg:aspect-auto lg:h-[calc(100svh-var(--header-h))]">
              {/* Square, and centred on the branch, so the markers stay in place however the frame crops it. */}
              <div className="absolute top-1/2 left-1/2 aspect-square min-h-full w-full -translate-1/2 lg:h-full lg:w-auto lg:min-w-full">
                <img src={`/images/maps/${branch.id}.svg`} alt={`Street map of the area around ${branchTitle(branch)}`} width={1000} height={1000} className="size-full" />
                {nearby.map((place, i) => (
                  <span key={place.name} aria-hidden style={onMap(branch.position, place)} className="absolute grid size-7 -translate-1/2 place-items-center bg-white text-sm font-bold text-navy">
                    {i + 1}
                  </span>
                ))}
                <span aria-hidden className="absolute top-1/2 left-1/2 size-6 -translate-1/2 rotate-45 border-3 border-white bg-red" />
              </div>
              <p className="absolute start-0 bottom-0 bg-navy px-3 py-1.5 text-xs text-(--muted)">
                Map ©{' '}
                <a className="link" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="branch-menu" className="field-hot">
        <div className="wrap section-y grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="branch-menu" className="display text-title">On the menu</h2>
            <p className="mt-5 max-w-md text-lead">Call {branch.name} with your order and ask what is ready today.</p>
            <a href={pages.menu.path} className="btn mt-7">Explore Our Menu</a>
          </div>
          <ul className="grid grid-cols-2 gap-x-8 self-start lg:col-span-6 lg:col-start-7">
            {menu.map((category) => (
              <li key={category.id} className="rule border-t">
                <a href={`${pages.menu.path}#${category.id}`} className="dish block py-3.5 text-item decoration-3 underline-offset-6 hover:underline">{category.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="other-branches" className="wrap section-y">
        <h2 id="other-branches" className="display text-title">Other branches</h2>
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((other) => (
            <li key={other.id} className="rule border-t py-5">
              <a href={branchPath(other)} className="dish text-item decoration-red decoration-3 underline-offset-6 hover:underline">{other.name}</a>
              <p className="mt-1 text-ink-soft">{other.emirate}</p>
            </li>
          ))}
        </ul>
        <a href={pages.locations.path} className="link mt-6 inline-block py-1 font-semibold">All locations</a>
      </section>
    </>
  )
}
