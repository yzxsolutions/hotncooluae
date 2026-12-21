import type { ReactNode } from 'react'
import { site } from '../config/site'
import { setConsent } from '../lib/consent'

export function Privacy() {
  return (
    <div className="wrap pt-12 pb-(--section) lg:pt-20">
      <h1 className="display text-hero">Privacy Policy</h1>
      <p className="mt-4 text-ink-soft">Last updated: 21 December 2026</p>
      <div className="mt-12 max-w-2xl space-y-10">
        <Block title="The short version">
          <p>You can read this website without telling us anything about yourself. There are no accounts, no order forms and no payments here, and we do not use advertising cookies.{!site.analyticsId && ' We do not use analytics cookies either.'}</p>
        </Block>
        <Block title="When you visit">
          <p>The website is hosted on GitHub Pages. Like any web host, GitHub may record technical details such as your IP address to keep the service secure. Its <a className="link" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">privacy statement</a> explains how it handles them.</p>
        </Block>
        {site.analyticsId && (
          <Block title="Analytics">
            <p>If you allow it, we use Google Analytics to count visits and to see which pages and buttons are used, such as Call Now or Get Directions. It sets cookies and receives your approximate location, your type of device and the pages you open. We do not send it your name, phone number or order. If you say no, it is not loaded at all.</p>
            <button type="button" className="link mt-3 py-1 font-semibold" onClick={() => setConsent(null)}>Change my choice</button>
          </Block>
        )}
        <Block title="When you contact us">
          <p>If you call or message us, we use the details you share, such as your name, number and order, to prepare your order and answer your question. We do not sell them.</p>
        </Block>
        <Block title="Links to other services">
          <p>Some links lead to services run by other companies, for example maps, messaging or social media. Their own privacy policies apply once you leave this website.</p>
        </Block>
        <Block title="Changes">
          <p>If the website starts to collect information in a new way, we will update this page first.</p>
        </Block>
        <Block title="Questions">
          <p>
            To ask what we hold about you, or to have it corrected or deleted, call{' '}
            <a className="link" href={site.phone.href}>{site.phone.international}</a>
            {site.email && <> or write to <a className="link" href={`mailto:${site.email}`}>{site.email}</a></>}.
          </p>
        </Block>
      </div>
    </div>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="dish text-heading">{title}</h2>
      <div className="mt-3 text-ink-soft">{children}</div>
    </section>
  )
}
