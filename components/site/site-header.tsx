import Link from 'next/link'
import { SiteNav } from './site-nav'

export function SiteHeader() {
  return (
    <header className="px-6">
      <div className="relative mx-auto flex w-full max-w-xl items-center justify-between gap-6 py-6">
        <Link
          href="/"
          className="rounded-sm text-sm font-medium tracking-tight text-foreground transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          Michael Cheban
        </Link>
        <SiteNav />
      </div>
    </header>
  )
}
