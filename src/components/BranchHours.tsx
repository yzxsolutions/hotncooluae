import type { OpeningHours } from '../data/branches'
import { hoursText } from '../lib/hours'

/** Shown only once management has confirmed the hours. */
export function BranchHours({ hours, className }: { hours: OpeningHours[] | null; className?: string }) {
  if (!hours) return null
  return <ul className={className}>{hours.map((entry) => <li key={entry.days[0]}>{hoursText(entry)}</li>)}</ul>
}
