import type { Branch } from '../data/branches'

/** '02:00' becomes 2 AM, '22:30' becomes 10:30 PM. */
function clock(time: string) {
  const [hour, minute] = time.split(':').map(Number)
  return `${hour % 12 || 12}${minute ? `:${String(minute).padStart(2, '0')}` : ''} ${hour < 12 ? 'AM' : 'PM'}`
}

/** Shown only once management has confirmed the hours. */
export function BranchHours({ hours }: { hours: NonNullable<Branch['hours']> }) {
  return (
    <ul>
      {hours.map(({ days, opens, closes }) => (
        <li key={days[0]}>
          {days.length === 7 ? 'Every day' : days.length > 1 ? `${days[0]} to ${days[days.length - 1]}` : days[0]}:{' '}
          {opens === '00:00' && closes === '23:59' ? 'open 24 hours' : `${clock(opens)} to ${clock(closes)}`}
        </li>
      ))}
    </ul>
  )
}
