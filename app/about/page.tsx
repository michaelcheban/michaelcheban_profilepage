import type { Metadata } from 'next'
import { SectionLabel } from '@/components/card/section-label'
import { DetailList } from '@/components/site/detail-list'
import { PageShell } from '@/components/site/page-shell'
import { TagList } from '@/components/site/tag-list'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Michael Cheban, a Computer Science student at the College of Western Idaho interested in software development, Linux, and how technology works.',
}

const interests = [
  'Software development',
  'Programming',
  'Operating systems',
  'Linux',
  'Debugging',
  'Troubleshooting',
  'Networking',
] as const

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="About me"
      description="A bit about who I am and what I'm learning."
    >
      <section aria-labelledby="background-heading" className="flex flex-col gap-4">
        <SectionLabel id="background-heading">Background</SectionLabel>
        <div className="flex flex-col gap-4 text-pretty text-base leading-relaxed text-foreground/90">
          <p>
            {
              "I'm a Computer Science student at the College of Western Idaho, taking college courses while finishing high school through Idaho Home Learning Academy."
            }
          </p>
          <p>
            {
              "I've always wanted to understand how technology works underneath the surface. That curiosity has led me into software development and programming, and into spending time with operating systems and Linux. I enjoy debugging and troubleshooting, whether that means tracking down a bug in my own code or figuring out why a computer or network isn't behaving the way it should."
            }
          </p>
          <p>
            {
              "Right now I'm focused on building a strong foundation, working on my own projects, and learning something new along the way."
            }
          </p>
        </div>
      </section>

      <section aria-labelledby="education-heading" className="flex flex-col gap-4">
        <SectionLabel id="education-heading">Education</SectionLabel>
        <DetailList
          items={[
            {
              term: 'College of Western Idaho',
              detail: 'Computer Science studies',
            },
            {
              term: 'Idaho Home Learning Academy',
              detail: 'Expected graduation 2029',
            },
          ]}
        />
      </section>

      <section aria-labelledby="interests-heading" className="flex flex-col gap-4">
        <SectionLabel id="interests-heading">Interests</SectionLabel>
        <TagList items={interests} label="Interests" />
      </section>
    </PageShell>
  )
}
