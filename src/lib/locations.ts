import { site } from '../config/site'
import type { Branch, Emirate, Place } from '../data/branches'

/**
 * Filled in by vite.config.ts from src/data/branches.ts. Filtering there, rather
 * than here, keeps unconfirmed addresses and numbers out of the published files.
 * Website code must import only types from that file, never its records.
 */
declare const __BRANCHES__: Branch[]
declare const __OFFICE__: Place | null

/** What the website shows. */
export const branches = __BRANCHES__
export const office = __OFFICE__

/** The order they are listed in. */
const emirates: Emirate[] = ['Dubai', 'Sharjah', 'Ajman']

/** Emirates that have a branch, each with its branches. */
export const branchesByEmirate = emirates
  .map((emirate) => ({ emirate, branches: branches.filter((branch) => branch.emirate === emirate) }))
  .filter((group) => group.branches.length > 0)

export const branchPath = (branch: Branch) => `/locations/${branch.id}/`

/** The branch as people search for it, e.g. "Hot N Cool Muweilah". */
export const branchTitle = (branch: Branch) => `${site.name} ${branch.name}`

export const directionsUrl = ({ google }: Place) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(google.name)}&destination_place_id=${google.placeId}`

export const placeUrl = ({ google }: Place) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(google.name)}&query_place_id=${google.placeId}`
