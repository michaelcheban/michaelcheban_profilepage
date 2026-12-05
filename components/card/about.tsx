import { SectionLabel } from './section-label'

export function About() {
  return (
    <section aria-labelledby="about-heading" className="flex flex-col gap-4">
      <SectionLabel id="about-heading">About</SectionLabel>
      <p className="text-pretty text-base leading-relaxed text-foreground/90">
        {
          "I'm a student at the College of Western Idaho, studying Computer Science. Alongside my education, I explore software development by working on programs, tools, and other technology-related projects."
        }
      </p>
    </section>
  )
}
