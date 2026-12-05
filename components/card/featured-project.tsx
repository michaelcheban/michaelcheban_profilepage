import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { featuredProject } from '@/lib/projects'
import { ProjectCard } from '@/components/site/project-card'
import { SectionLabel } from './section-label'

export function FeaturedProject() {
  return (
    <section aria-labelledby="featured-heading" className="flex flex-col gap-4">
      <SectionLabel id="featured-heading">Featured project</SectionLabel>
      <ProjectCard project={featuredProject} />
      <Link
        href="/projects"
        className="group flex w-fit items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        All projects
        <ArrowRight
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </Link>
    </section>
  )
}
