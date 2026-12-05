import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/projects'
import { TagList } from './tag-list'

export function ProjectCard({
  project,
  headingLevel: Heading = 'h3',
}: {
  project: Project
  headingLevel?: 'h2' | 'h3'
}) {
  const meta = [project.type, project.developer].filter(Boolean).join(' · ')

  return (
    <article className="flex flex-col gap-5 rounded-lg border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <Heading className="text-xl font-semibold tracking-tight text-foreground">
            {project.name}
          </Heading>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-primary">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary"
            />
            <span className="sr-only">Status: </span>
            {project.status}
          </p>
        </div>
        <p className="font-mono text-xs text-muted-foreground">{meta}</p>
      </div>

      <p className="text-pretty text-base leading-relaxed text-foreground/90">
        {project.description}
      </p>

      <TagList items={project.technologies} label={`${project.name} technologies`} />

      {project.repositoryUrl && (
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex w-fit items-center gap-1.5 rounded-sm font-mono text-sm text-primary transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          View repository
          <ArrowUpRight
            className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </article>
  )
}
