import type { PageMeta } from '../config/pages'

/** Home / Section / This page. The same trail is in the structured data, in src/entry-server.tsx. */
export function Breadcrumb({ parents, current }: { parents: PageMeta[]; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-ink-soft">
      <ol className="flex flex-wrap gap-x-2">
        {parents.map((page, i) => (
          <li key={page.path}>
            {i > 0 && <span aria-hidden className="me-2">/</span>}
            <a href={page.path} className="link inline-block py-1">{page.nav}</a>
          </li>
        ))}
        <li aria-current="page" className="py-1"><span aria-hidden className="me-2">/</span>{current}</li>
      </ol>
    </nav>
  )
}
