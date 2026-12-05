import type { Metadata } from 'next'
import { SectionLabel } from '@/components/card/section-label'
import { DetailList } from '@/components/site/detail-list'
import { PageShell } from '@/components/site/page-shell'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Michael Cheban, a Computer Science student at the College of Western Idaho.',
}

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="About me"
      description="A bit about who I am and what I'm working toward."
    >
      <section aria-labelledby="background-heading" className="flex flex-col gap-4">
        <SectionLabel id="background-heading">Background</SectionLabel>
        <p className="text-pretty text-base leading-relaxed text-foreground/90">
          {
            "I'm a student at the College of Western Idaho, studying Computer Science. Alongside my education, I explore software development by working on programs, tools, and other technology-related projects."
          }
        </p>
      </section>

      <section aria-labelledby="education-heading" className="flex flex-col gap-4">
        <SectionLabel id="education-heading">Education</SectionLabel>
        <DetailList
          items={[
            { term: 'College of Western Idaho', detail: 'Computer Science' },
          ]}
        />
      </section>

      <section aria-labelledby="interests-heading" className="flex flex-col gap-4">
        <SectionLabel id="interests-heading">Interests</SectionLabel>
        <DetailList
          items={[
            { term: 'Software development', detail: 'Programs & tools' },
            { term: 'Technology', detail: 'Side projects' },
          ]}
        />
      </section>
    </PageShell>
  )
}
