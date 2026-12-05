import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, FileText } from 'lucide-react'
import { SectionLabel } from '@/components/card/section-label'
import { PageShell } from '@/components/site/page-shell'
import { resume } from '@/lib/resume'

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Resume for Michael Cheban, Computer Science student.',
}

const inlineLink =
  'rounded-sm text-foreground underline decoration-border underline-offset-4 transition-colors duration-200 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export default function ResumePage() {
  return (
    <PageShell
      eyebrow="Resume"
      title="Resume"
      description="A summary of my education and background."
    >
      <section aria-labelledby="document-heading" className="flex flex-col gap-4">
        <SectionLabel id="document-heading">Document</SectionLabel>
        {resume.pdfPath ? (
          <a
            href={resume.pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-lg border border-border bg-card px-5 py-5 transition-colors duration-200 hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <FileText className="size-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-sm font-medium text-foreground">
                View resume (PDF)
              </span>
              {resume.updated && (
                <span className="font-mono text-xs text-muted-foreground">
                  Updated {resume.updated}
                </span>
              )}
            </span>
            <ArrowUpRight
              className="size-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : (
          <div className="flex flex-col gap-3 rounded-lg border border-dashed border-border px-5 py-8">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-primary">
              <FileText className="size-4" aria-hidden="true" />
              Resume in progress
            </p>
            <p className="text-pretty text-base leading-relaxed text-foreground/90">
              {"I'm still finishing my resume. Once it's ready, you'll be able to view and download it here. In the meantime, you can read about my "}
              <Link href="/about" className={inlineLink}>
                education
              </Link>
              {', see my '}
              <Link href="/skills" className={inlineLink}>
                skills
              </Link>
              {', or '}
              <Link href="/contact" className={inlineLink}>
                get in touch
              </Link>
              .
            </p>
          </div>
        )}
      </section>
    </PageShell>
  )
}
