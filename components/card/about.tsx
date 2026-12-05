import { SectionLabel } from './section-label'

export function About() {
  return (
    <section aria-labelledby="about-heading" className="flex flex-col gap-4">
      <SectionLabel id="about-heading">About</SectionLabel>
      <p className="text-pretty text-base leading-relaxed text-foreground/90">
        {
          "I'm a Computer Science student at the College of Western Idaho. I like understanding how software and computer systems work, and I learn by building programs, tools, and other technology projects."
        }
      </p>
    </section>
  )
}
