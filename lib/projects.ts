export type Project = {
  name: string
  status: string
  type: string
  developer?: string
  description: string
  technologies: readonly string[]
  repositoryUrl?: string
}

export const featuredProject: Project = {
  name: 'Gather',
  status: 'In development',
  type: 'Web application',
  developer: 'Datorg Studios',
  description:
    'A church operations and volunteer coordination app designed to help churches organize their teams, schedules, tasks, and announcements. Gather is an active project, and its features are still being designed and built.',
  technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase'],
}

export const otherProjects: readonly Project[] = []
