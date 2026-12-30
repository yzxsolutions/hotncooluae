import type { OpeningHours } from '../data/branches'

/** '02:00' becomes 2 AM, '22:30' becomes 10:30 PM. */
function clock(time: string) {
  const [hour, minute] = time.split(':').map(Number)
  return `${hour % 12 || 12}${minute ? `:${String(minute).padStart(2, '0')}` : ''} ${hour < 12 ? 'AM' : 'PM'}`
}

const isAllDay = ({ opens, closes }: OpeningHours) => opens === '00:00' && closes === '23:59'

const dayRange = (days: OpeningHours['days']) =>
  days.length === 7 ? 'Every day' : days.length > 1 ? `${days[0]} to ${days[days.length - 1]}` : days[0]

export const isAlwaysOpen = (hours: OpeningHours[]) => hours.some((entry) => entry.days.length === 7 && isAllDay(entry))

/** "Every day: open 24 hours", "Monday to Friday: 10 AM to 2 AM" */
export function hoursText(entry: OpeningHours) {
  return `${dayRange(entry.days)}: ${isAllDay(entry) ? 'open 24 hours' : `${clock(entry.opens)} to ${clock(entry.closes)}`}`
}

/** The same for use in a sentence: "24 hours, every day", "from 10 AM to 2 AM, Monday to Friday" */
export function openingTimes(entry: OpeningHours) {
  const when = entry.days.length === 7 ? 'every day' : dayRange(entry.days)
  return `${isAllDay(entry) ? '24 hours' : `from ${clock(entry.opens)} to ${clock(entry.closes)}`}, ${when}`
}
