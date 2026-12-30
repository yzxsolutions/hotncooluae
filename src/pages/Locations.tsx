import { useEffect, useState } from 'react'
import { BranchActions, PhoneNumbers } from '../components/BranchActions'
import { BranchHours } from '../components/BranchHours'
import { CoastMap } from '../components/CoastMap'
import { CorporateOffice } from '../components/CorporateOffice'
import type { Branch, Emirate } from '../data/branches'
import { branches, branchesByEmirate, branchPath } from '../lib/locations'

const filters: (Emirate | null)[] = [null, ...branchesByEmirate.map((group) => group.emirate)]

export function Locations() {
  const [emirate, setEmirate] = useState<Emirate | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const groups = branchesByEmirate.filter((group) => !emirate || group.emirate === emirate)
  const count = groups.reduce((total, group) => total + group.branches.length, 0)

  // /locations/#baniyas points out that branch on the map.
  useEffect(() => {
    const readHash = () => {
      const id = window.location.hash.slice(1)
      if (branches.some((branch) => branch.id === id)) {
        setEmirate(null)
        setActive(id)
      }
    }
    readHash()
    window.addEventListener('hashchange', readHash)
    return () => window.removeEventListener('hashchange', readHash)
  }, [])

  const choose = (next: Emirate | null) => {
    setEmirate(next)
    setActive(null)
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="field-cool">
          <div className="px-(--gutter) py-10 lg:sticky lg:top-(--header-h) lg:flex lg:h-[calc(100svh-var(--header-h))] lg:flex-col lg:justify-between lg:gap-6 lg:py-12">
            <h1 className="display text-hero lg:text-[clamp(4rem,7.6vw,9.5rem)]">Our locations</h1>
            <div className="-mx-2 mt-6 lg:mt-0">
              <CoastMap branches={branches} emirate={emirate} active={active} />
              <p className="px-2 pt-3 text-xs text-(--muted)">
                Coastline ©{' '}
                <a className="link" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="sticky top-(--header-h) z-10 border-b border-navy/20 bg-paper">
            <div role="group" aria-label="Filter by emirate" className="scroller gap-6 px-(--gutter) lg:gap-9">
              {filters.map((name) => (
                <button
                  key={name ?? 'all'}
                  type="button"
                  aria-pressed={emirate === name}
                  onClick={() => choose(name)}
                  className="h-14 shrink-0 border-b-3 border-transparent whitespace-nowrap hover:border-steel aria-pressed:border-red aria-pressed:font-semibold"
                >
                  {name ?? 'All Locations'}
                </button>
              ))}
            </div>
          </div>
          <p role="status" className="sr-only">{count === 1 ? '1 branch' : `${count} branches`} shown</p>

          <div className="px-(--gutter) pt-10 pb-(--section) lg:pt-14" onMouseLeave={() => setActive(null)}>
            {groups.map((group) => (
              <section key={group.emirate} aria-labelledby={`${group.emirate}-title`} className="mb-14 last:mb-0">
                <h2 id={`${group.emirate}-title`} className="display text-title text-red">{group.emirate}</h2>
                <ul className="mt-5">
                  {group.branches.map((branch) => <BranchEntry key={branch.id} branch={branch} onPoint={setActive} />)}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
      <CorporateOffice />
    </>
  )
}

function BranchEntry({ branch, onPoint }: { branch: Branch; onPoint: (id: string) => void }) {
  return (
    <li
      id={branch.id}
      onMouseEnter={() => onPoint(branch.id)}
      onFocus={() => onPoint(branch.id)}
      className="rule scroll-mt-40 border-t py-7"
    >
      <div className="grid gap-x-8 gap-y-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <h3 className="dish text-heading">
            <a href={branchPath(branch)} className="decoration-red decoration-3 underline-offset-6 hover:underline">{branch.name}</a>
          </h3>
          <address className="mt-2 text-ink-soft">
            {branch.street}<br />{[branch.area, branch.emirate].filter(Boolean).join(', ')}
          </address>
          <BranchHours hours={branch.hours} className="mt-1" />
        </div>
        <div className="sm:pt-1.5"><PhoneNumbers place={branch} /></div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <BranchActions branch={branch} />
        <a href={branchPath(branch)} className="link py-1" aria-label={`Street map and details: ${branch.name}`}>Street map and details</a>
      </div>
    </li>
  )
}
