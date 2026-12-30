/** Plain sentences about the business, built from src/data so that they stay true when it changes. */
import type { Branch, OpeningHours } from '../data/branches'
import { site } from '../config/site'
import { isAlwaysOpen, openingTimes } from './hours'
import { branches, branchesByEmirate } from './locations'

const words = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
export const numberWord = (count: number) => words[count] ?? String(count)

export const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/** "Dubai, Sharjah and Ajman" */
export const list = (items: string[], last = 'and') =>
  items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${last} ${items[items.length - 1]}`

/** Completes "is open …": "24 hours, every day", "from 10 AM to 2 AM, every day" */
export const openSentence = (hours: OpeningHours[]) => list(hours.map(openingTimes))

export const branchCount = `${numberWord(branches.length)} ${branches.length === 1 ? 'branch' : 'branches'}`

export const alwaysOpen = branches.filter((branch) => branch.hours && isAlwaysOpen(branch.hours))

/** "Muweilah is open from 10 AM to 2 AM, every day." for each branch that closes */
const otherHours = branches
  .filter((branch): branch is Branch & { hours: OpeningHours[] } => Boolean(branch.hours && !isAlwaysOpen(branch.hours)))
  .map((branch) => `${branch.name} is open ${openSentence(branch.hours)}.`)

export const whereWeAre = `${site.name} has ${branchCount} in the UAE: ${branchesByEmirate
  .map((group) => `${list(group.branches.map((branch) => branch.name))} in ${group.emirate}`)
  .join('; ')}.`

export const whenWeAreOpen = [
  alwaysOpen.length > 0 && `${capital(numberWord(alwaysOpen.length))} of them ${alwaysOpen.length === 1 ? 'is' : 'are'} open 24 hours, every day.`,
  ...otherHours,
].filter(Boolean).join(' ')

export const openAllHours = [
  alwaysOpen.length > 0 ? `${list(alwaysOpen.map((branch) => branch.name))} ${alwaysOpen.length === 1 ? 'is' : 'are'} open 24 hours, every day.` : 'None of them at the moment.',
  ...otherHours,
].join(' ')
