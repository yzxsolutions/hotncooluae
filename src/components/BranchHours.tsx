import type { Branch } from '../data/branches'

/** Shown only once management has confirmed the hours. */
export function BranchHours({ hours }: { hours: NonNullable<Branch['hours']> }) {
  return (
    <ul>
      {hours.map(({ days, opens, closes }) => (
        <li key={days[0]}>
          {days.length === 7 ? 'Every day' : days.length > 1 ? `${days[0]} to ${days[days.length - 1]}` : days[0]}:{' '}
          {opens === '00:00' && closes === '23:59' ? 'open 24 hours' : `${opens} to ${closes}`}
        </li>
      ))}
    </ul>
  )
}
