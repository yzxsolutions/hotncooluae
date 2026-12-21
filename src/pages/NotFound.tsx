import { OrderButton } from '../components/OrderButton'
import { pages } from '../config/pages'

export function NotFound() {
  return (
    <div className="field-cool">
      <div className="wrap flex min-h-[70svh] flex-col items-start justify-center py-20">
        <h1 className="display text-hero">This page has gone cold.</h1>
        <p className="mt-6 max-w-md text-lead text-(--muted)">The address may have changed. The food has not.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={pages.menu.path} className="btn">Explore Our Menu</a>
          <OrderButton className="btn btn-line" />
        </div>
      </div>
    </div>
  )
}
