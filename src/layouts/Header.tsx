import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { OrderButton } from '../components/OrderButton'
import { navPages, pages } from '../config/pages'
import { site } from '../config/site'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href={pages.home.path} className={`flex items-center gap-3 ${className}`} aria-label={`${site.name}, home`}>
      <img src="/images/brand/hotncool-emblem.svg" alt="" width={519} height={548} className="h-13 w-auto lg:h-16" />
      <img src="/images/brand/hotncool-wordmark.svg" alt="" width={518} height={99} className="h-6 w-auto max-[359px]:hidden lg:h-7 lg:max-xl:hidden" />
    </a>
  )
}

export function Header({ path }: { path: string }) {
  const drawer = useRef<HTMLDialogElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // A branch page also highlights Locations, the section it belongs to.
  const current = (href: string) => (href === path ? 'page' : href !== '/' && path.startsWith(href) ? 'true' : undefined)

  return (
    <header
      className={`sticky top-0 z-30 border-b bg-white transition-colors duration-200 ${scrolled ? 'border-navy/20' : 'border-transparent'}`}
    >
      <div className="wrap flex h-(--header-h) items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 whitespace-nowrap xl:gap-9">
            {navPages.map((page) => (
              <li key={page.path}>
                <a
                  href={page.path}
                  aria-current={current(page.path)}
                  className="border-b-3 border-transparent py-2 font-semibold transition-colors hover:border-steel aria-[current]:border-red"
                >
                  {page.nav}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <OrderButton className="btn hidden min-h-12 whitespace-nowrap sm:inline-flex" />
          <button
            type="button"
            className="grid size-12 place-items-center lg:hidden"
            aria-label="Open menu"
            onClick={() => drawer.current?.showModal()}
          >
            <Menu size={28} aria-hidden />
          </button>
        </div>
      </div>

      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/click-events-have-key-events -- the backdrop click is a shortcut; Escape and the close button do the same */}
      <dialog
        ref={drawer}
        aria-label="Site menu"
        className="drawer field-cool ms-auto me-0 h-dvh w-[min(26rem,100vw)] overflow-y-auto lg:hidden"
        onClick={(event) => event.target === event.currentTarget && drawer.current?.close()}
      >
        <div className="flex min-h-full flex-col px-(--gutter) pb-8">
          <div className="flex h-(--header-h) items-center justify-between">
            <img src="/images/brand/hotncool-emblem.svg" alt={site.name} width={519} height={548} className="h-13 w-auto" />
            <button type="button" className="-me-2 grid size-12 place-items-center" aria-label="Close menu" onClick={() => drawer.current?.close()}>
              <X size={28} aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-8">
            <ul>
              {navPages.map((page) => (
                <li key={page.path}>
                  <a href={page.path} aria-current={current(page.path)} className="group flex items-center gap-4 py-2.5">
                    <span className="display text-[2.75rem]">{page.nav}</span>
                    <span className="h-1 w-8 bg-red opacity-0 group-aria-[current]:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={site.phone.href} className="btn w-full">
            <Phone size={18} aria-hidden /> {site.phone.display}
          </a>
        </div>
      </dialog>
    </header>
  )
}
