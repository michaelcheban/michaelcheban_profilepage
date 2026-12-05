import { ArrowUpRight, Handshake, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './brand-icons'
import { SectionLabel } from './section-label'

const links = [
  {
    label: 'Email',
    value: 'michaelpcheban@gmail.com',
    href: 'mailto:michaelpcheban@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/michaelcheban',
    href: 'https://linkedin.com/in/michaelcheban',
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'Handshake',
    value: 'app.joinhandshake.com/profiles/michaelcheban',
    href: 'https://app.joinhandshake.com/profiles/michaelcheban',
    icon: Handshake,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/michaelcheban',
    href: 'https://github.com/michaelcheban',
    icon: GitHubIcon,
    external: true,
  },
] as const

export function ContactLinks({ label = 'Contact' }: { label?: string }) {
  return (
    <section aria-labelledby="contact-heading" className="flex flex-col gap-4">
      <SectionLabel id="contact-heading">{label}</SectionLabel>
      <ul className="flex flex-col">
        {links.map(({ label, value, href, icon: Icon, external }) => (
          <li key={label} className="border-b border-border last:border-b-0">
            <a
              href={href}
              {...(external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="group -mx-3 flex items-center gap-4 rounded-lg px-3 py-4 transition-colors duration-200 hover:bg-card focus-visible:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Icon
                className="size-5 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary"
                aria-hidden="true"
              />
              <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span className="text-sm font-medium text-foreground">
                  {label}
                </span>
                <span className="truncate font-mono text-sm text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
                  {value}
                </span>
              </span>
              <ArrowUpRight
                className="size-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden="true"
              />
              {external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
