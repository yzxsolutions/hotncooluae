/** The visitor's answer to the analytics question, kept in their own browser. */
export type Consent = 'granted' | 'denied'

const KEY = 'analytics-consent'
const listeners = new Set<() => void>()
let answer: Consent | null | undefined

export function getConsent(): Consent | null {
  if (answer === undefined) {
    try {
      const saved = localStorage.getItem(KEY)
      answer = saved === 'granted' || saved === 'denied' ? saved : null
    } catch {
      answer = null
    }
  }
  return answer
}

/** `null` asks the question again. */
export function setConsent(next: Consent | null) {
  answer = next
  try {
    if (next) localStorage.setItem(KEY, next)
    else localStorage.removeItem(KEY)
  } catch {
    // Private browsing: the answer lasts until the page is closed.
  }
  listeners.forEach((listener) => listener())
}

export function onConsentChange(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}
