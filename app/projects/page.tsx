import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from '@/components/card/section-label'
import { PageShell } from '@/components/site/page-shell'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Programs, tools, and technology projects by Michael Cheban.',
}

export default function ProjectsPage() {
  return (
    <PageShell
      eyebrow="Projects"
      title="Projects"
      description="Programs, tools, and other technology-related projects I'm building."
    >
      <section aria-labelledby="work-heading" className="flex flex-col gap-4">
        <SectionLabel id="work-heading">Selected work</SectionLabel>
        <div className="flex flex-col gap-4 rounded-lg border border-dashed border-border px-5 py-8">
          <p className="text-pretty text-base leading-relaxed text-foreground/90">
            Project write-ups are on the way. In the meantime, you can browse my
            code on GitHub.
          </p>
          <a
            href="https://github.com/michaelcheban"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-fit items-center gap-1.5 rounded-sm font-mono text-sm text-primary transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            github.com/michaelcheban
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </section>
    </PageShell>
  )
}
