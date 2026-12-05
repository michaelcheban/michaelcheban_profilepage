import type { Metadata } from 'next'
import { SectionLabel } from '@/components/card/section-label'
import { DetailList } from '@/components/site/detail-list'
import { PageShell } from '@/components/site/page-shell'

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Education and experience for Michael Cheban.',
}

export default function ResumePage() {
  return (
    <PageShell
      eyebrow="Resume"
      title="Resume"
      description="Education, experience, and skills."
    >
      <section aria-labelledby="education-heading" className="flex flex-col gap-4">
        <SectionLabel id="education-heading">Education</SectionLabel>
        <DetailList
          items={[
            { term: 'College of Western Idaho', detail: 'Computer Science' },
          ]}
        />
      </section>

      <section aria-labelledby="experience-heading" className="flex flex-col gap-4">
        <SectionLabel id="experience-heading">Experience</SectionLabel>
        <p className="text-pretty text-base leading-relaxed text-muted-foreground">
          {
            "Experience details are coming soon. For now, you can find my full background on LinkedIn or Handshake."
          }
        </p>
      </section>
    </PageShell>
  )
}
