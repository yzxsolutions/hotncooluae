import { useSyncExternalStore } from 'react'

declare const __BUILD_DAY__: string
const never = () => () => {}

/** Today in the UAE, e.g. '2027-01-31'. */
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dubai' })

/**
 * Pages are written on the day of the build and may be read months later. The
 * browser starts from the build day, matching the HTML, then moves to today.
 */
export const useToday = () => useSyncExternalStore(never, today, () => __BUILD_DAY__)
