/**
 * Common questions, for the /faq/ page and each branch page.
 *
 * Start every answer with the answer itself: search engines and AI assistants
 * often quote only the first sentence. Hours, numbers, distances and prices are
 * read from branches.ts and menu.ts, so change them there and never type them here.
 * Leave out anything the restaurant has not confirmed.
 */
import { categoryPath, pages } from '../config/pages'
import { site } from '../config/site'
import { alwaysOpen, list, openAllHours, openSentence, whereWeAre } from '../lib/facts'
import { distance, metresBetween } from '../lib/geo'
import { isAlwaysOpen } from '../lib/hours'
import { branches, branchPath, branchTitle } from '../lib/locations'
import type { Branch } from './branches'
import { menu } from './menu'

export interface Question {
  question: string
  answer: string
  link?: { label: string; href: string }
}

const dishes = menu.flatMap((category) => category.items)

/** "AED 16", "AED 10 or 13". Stops the build if the dish has gone from the menu. */
function price(id: string) {
  const dish = dishes.find((item) => item.id === id)
  if (dish?.price === undefined) throw new Error(`src/data/faq.ts: no price for "${id}" in src/data/menu.ts`)
  return `AED ${[dish.price].flat().map((amount) => (Number.isInteger(amount) ? amount : amount.toFixed(2))).join(' or ')}`
}

const away = (branch: Branch, name: string) => {
  const place = branch.nearby.find((entry) => entry.name === name)
  if (!place) throw new Error(`src/data/branches.ts: "${name}" is not in nearby for ${branch.name}`)
  return `${name} is ${distance(metresBetween(branch.position, place))} away`
}

const phones = (branch: Branch) => list(branch.phones.map((phone) => phone.display), 'or')

/** Answers about one branch. */
export function branchQuestions(branch: Branch): Question[] {
  const questions: Question[] = []
  if (branch.hours) {
    const open = isAlwaysOpen(branch.hours)
    const [nearest] = alwaysOpen
      .filter((other) => other.id !== branch.id)
      .sort((a, b) => metresBetween(branch.position, a.position) - metresBetween(branch.position, b.position))
    questions.push({
      question: `Is ${branchTitle(branch)} open 24 hours?`,
      answer: open
        ? `Yes. ${branchTitle(branch)} is open 24 hours, every day.`
        : `No. ${branchTitle(branch)} is open ${openSentence(branch.hours)}.${nearest ? ` The nearest branch that is open 24 hours is ${nearest.name}, on ${nearest.phones[0].display}.` : ''}`,
    })
  }
  questions.push(
    {
      question: branch.landmarks.question,
      answer: `Yes. ${list(branch.landmarks.places.map((name) => away(branch, name)))}, in a straight line.`,
    },
    {
      question: `How do I order from ${branchTitle(branch)}?`,
      answer: `Call ${phones(branch)}.${branch.whatsapp ? ' You can also order on WhatsApp.' : ''} This branch does dine-in, takeaway and delivery. Takeaway and delivery charges are extra.`,
    },
  )
  return questions
}

/** The branch closest to a well-known place. */
function nearestTo(name: string, question: string): Question[] {
  const [found] = branches
    .flatMap((branch) => branch.nearby.filter((place) => place.name === name).map((place) => ({ branch, metres: metresBetween(branch.position, place) })))
    .sort((a, b) => a.metres - b.metres)
  if (!found) return []
  return [{
    question,
    answer: `${branchTitle(found.branch)}, ${distance(found.metres)} away in a straight line. Address: ${[found.branch.street, found.branch.area, found.branch.emirate].filter(Boolean).join(', ')}.`,
    link: { label: 'Map and directions', href: branchPath(found.branch) },
  }]
}

const onWhatsApp = branches.filter((branch) => branch.whatsapp)

export const faq: { id: string; title: string; questions: Question[] }[] = [
  {
    id: 'branches',
    title: 'Branches and hours',
    questions: branches.length === 0 ? [] : [
      { question: `How many ${site.name} branches are there?`, answer: whereWeAre, link: { label: 'See all locations', href: pages.locations.path } },
      { question: `When did ${site.name} start?`, answer: `${site.name} has been open since ${site.founded}.` },
      { question: `Which ${site.name} branches are open 24 hours?`, answer: openAllHours },
      ...nearestTo('Baniyas Square metro station', 'Which branch is nearest to Baniyas Square metro station?'),
      ...nearestTo('Deira Gold Souk', 'Which branch is nearest to the Deira Gold Souk?'),
      ...nearestTo('Ajman University', 'Which branch is nearest to Ajman University?'),
    ],
  },
  {
    id: 'menu',
    title: 'Menu and prices',
    questions: [
      ...(site.halal ? [{ question: `Is the food at ${site.name} halal?`, answer: `Yes. All the food at ${site.name} is halal, at every branch.` }] : []),
      {
        question: `What food does ${site.name} serve?`,
        answer: 'Burgers, club sandwiches, wraps, charcoal-grilled chicken, shawarma, filled paratha, broasted chicken, pizza and biriyani. To drink, there is karak tea, coffee, fresh juice and milkshakes, and there are desserts such as falooda.',
        link: { label: 'See the menu', href: pages.menu.path },
      },
      {
        question: 'How much is a biriyani?',
        answer: `Chicken Biriyani is ${price('chicken-biriyani')}, Mutton Biriyani is ${price('mutton-biriyani')} and Veg Biriyani is ${price('veg-biriyani')}.`,
        link: { label: 'All biriyani', href: categoryPath('biriyani') },
      },
      {
        question: 'How much is a shawarma?',
        answer: `A Shawarma Roll is ${price('shawarma-roll')}, served with pickles.`,
        link: { label: 'Shawarma and paratha', href: categoryPath('shawarma') },
      },
      {
        question: 'How much is a burger?',
        answer: `The Zinger Burger is ${price('zinger-burger')} with fries. The Chicken or Beef Burger Special is ${price('chicken-or-beef-burger-special')} with cheese and fries, and the Angus Burger is ${price('angus-burger')}.`,
        link: { label: 'All burgers', href: categoryPath('burgers') },
      },
      {
        question: 'What is there without meat?',
        answer: 'Veg Biriyani, Veg Pizza, Margherita Pizza and the Falafel Paratha. If you avoid meat altogether, tell the branch when you order, so that the kitchen can advise you.',
      },
      {
        question: 'What if I have an allergy?',
        answer: 'Tell the branch before you order, so that the kitchen can advise you.',
      },
    ],
  },
  {
    id: 'ordering',
    title: 'Ordering',
    questions: [
      {
        question: `How do I order from ${site.name}?`,
        answer: `Call the branch nearest to you. ${branches.map((branch) => `${branch.name}: ${branch.phones[0].display}.`).join(' ')}`,
        link: { label: 'Contact us', href: pages.contact.path },
      },
      ...(onWhatsApp.length > 0 ? [{
        question: 'Can I order on WhatsApp?',
        answer: `Yes, from ${list(onWhatsApp.map(branchTitle))}. For any other branch, please call.`,
        link: { label: `Order from ${onWhatsApp[0].name}`, href: branchPath(onWhatsApp[0]) },
      }] : []),
      {
        question: `Does ${site.name} do dine-in, takeaway and delivery?`,
        answer: 'Yes. Every branch does all three. Takeaway and delivery charges are extra, so ask your branch what they come to when you call.',
      },
    ],
  },
].filter((group) => group.questions.length > 0)
