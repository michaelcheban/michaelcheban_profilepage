import type { Metadata } from 'next'
import { SectionLabel } from '@/components/card/section-label'
import { PageShell } from '@/components/site/page-shell'
import { TagList } from '@/components/site/tag-list'

export const metadata: Metadata = {
  title: 'Skills',
  description:
    'Programming languages and technical areas Michael Cheban is learning and working with.',
}

const languages = [
  'Python',
  'JavaScript',
  'TypeScript',
  'HTML',
  'CSS',
  'Java',
  'C',
  'C++',
  'SQL',
  'Bash / Shell',
] as const

const technicalAreas = [
  'Software development',
  'Debugging and bug fixing',
  'Linux and operating systems',
  'Computer troubleshooting',
  'Networking',
  'Technical problem-solving',
  'Learning and working with development tools',
] as const

export default function SkillsPage() {
  return (
    <PageShell
      eyebrow="Skills"
      title="Skills"
      description="The languages and technical areas I've been learning and working with through my studies and projects."
    >
      <section aria-labelledby="languages-heading" className="flex flex-col gap-4">
        <SectionLabel id="languages-heading">
          Programming and web development
        </SectionLabel>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {
            "Languages I've used in coursework and personal projects. My experience varies from language to language, and I'm still building depth in each."
          }
        </p>
        <TagList items={languages} label="Programming languages" />
      </section>

      <section aria-labelledby="areas-heading" className="flex flex-col gap-4">
        <SectionLabel id="areas-heading">Technical areas</SectionLabel>
        <ul className="flex flex-col">
          {technicalAreas.map((area) => (
            <li
              key={area}
              className="border-b border-border py-3.5 text-sm text-foreground last:border-b-0"
            >
              {area}
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  )
}
