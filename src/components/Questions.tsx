import type { Question } from '../data/faq'

/** Questions with their answers in full view: nothing to open, for people or for search and AI assistants. */
export function Questions({ items, className = '' }: { items: Question[]; className?: string }) {
  return (
    <div className={`grid gap-x-10 gap-y-7 ${className}`}>
      {items.map(({ question, answer, link }) => (
        <div key={question} className="rule border-t pt-5">
          <h3 className="dish text-item">{question}</h3>
          <p className="mt-2 text-ink-soft">{answer}</p>
          {link && <a href={link.href} className="link mt-2 inline-block py-1 font-semibold">{link.label}</a>}
        </div>
      ))}
    </div>
  )
}
