import { useSyncExternalStore } from 'react'
import { pages } from '../config/pages'
import { site } from '../config/site'
import { getConsent, onConsentChange, setConsent } from '../lib/consent'

/** Asked once, and only when Google Analytics is switched on in src/config/site.ts. */
export function ConsentBanner() {
  const answered = useSyncExternalStore(onConsentChange, () => getConsent() !== null, () => true)
  if (!site.analyticsId || answered) return null
  return (
    <section aria-label="Analytics choice" className="field-paper fixed inset-x-0 bottom-(--order-bar-h) z-20 border-t border-navy/20">
      <div className="wrap flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-[0.9375rem]">
          May we use Google Analytics to count visits and see which pages help? <a href={pages.privacy.path} className="link">Privacy Policy</a>
        </p>
        <div className="flex gap-2.5">
          <button type="button" className="btn btn-line min-h-12 flex-1" onClick={() => setConsent('denied')}>No thanks</button>
          <button type="button" className="btn btn-line min-h-12 flex-1" onClick={() => setConsent('granted')}>Allow</button>
        </div>
      </div>
    </section>
  )
}
