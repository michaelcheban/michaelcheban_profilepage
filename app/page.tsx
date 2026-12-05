import { Hero } from '@/components/card/hero'
import { About } from '@/components/card/about'
import { ContactLinks } from '@/components/card/contact-links'

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center px-6 py-16 sm:py-24">
      <div className="flex w-full max-w-xl flex-col gap-14 sm:gap-16">
        <Hero />
        <About />
        <ContactLinks />
      </div>
    </main>
  )
}
