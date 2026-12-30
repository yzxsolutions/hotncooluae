import { branchesByEmirate, branchPath, directionsUrl } from '../lib/locations'
import { PhoneNumbers } from './BranchActions'
import { BranchHours } from './BranchHours'

/** Every branch at a glance, one column per emirate. */
export function BranchDirectory() {
  return (
    <div className="grid gap-x-10 gap-y-12 md:grid-cols-3">
      {branchesByEmirate.map((group) => (
        <section key={group.emirate} aria-labelledby={`directory-${group.emirate}`}>
          <h3 id={`directory-${group.emirate}`} className="display text-title text-red">{group.emirate}</h3>
          <ul className="mt-4">
            {group.branches.map((branch) => (
              <li key={branch.id} className="rule border-t py-5">
                <a href={branchPath(branch)} className="dish text-item decoration-red decoration-3 underline-offset-6 hover:underline">
                  {branch.name}
                </a>
                <address className="mt-1.5 text-[0.9375rem] leading-normal text-(--muted)">
                  {[branch.street, branch.area].filter(Boolean).join(', ')}
                </address>
                <BranchHours hours={branch.hours} className="text-[0.9375rem]" />
                <div className="mt-2 flex flex-wrap items-end justify-between gap-x-6">
                  <PhoneNumbers place={branch} />
                  <a href={directionsUrl(branch)} target="_blank" rel="noopener" className="link py-1" aria-label={`Get Directions: ${branch.name}`}>
                    Get Directions
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
