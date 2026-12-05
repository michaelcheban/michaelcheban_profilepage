import type { Metadata } from 'next'
import { ContactLinks } from '@/components/card/contact-links'
import { PageShell } from '@/components/site/page-shell'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Michael Cheban by email, LinkedIn, Handshake, or GitHub.',
}

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Get in touch"
      description="Reach out by email or connect with me on any of the profiles below."
    >
      <ContactLinks label="Links" />
    </PageShell>
  )
}
