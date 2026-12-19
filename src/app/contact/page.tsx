import { researchProfiles } from '@/lib/research-profiles'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionPage } from '@/components/section-page'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
    title: 'Contact',
    description: "Contact Desmond Kwame Nunoo, a software engineer and STEM educator in Accra, Ghana, by email or through his professional and research profiles.",
    path: '/contact',
})

const contactLinks = [
    { label: 'Email', value: 'desmondknunoo@gmail.com', href: 'mailto:desmondknunoo@gmail.com' },
    { label: 'LinkedIn', value: 'linkedin.com/in/desmondknunoo', href: 'https://linkedin.com/in/desmondknunoo' },
    { label: 'X', value: 'x.com/desmondknunoo', href: 'https://x.com/desmondknunoo' },
    { label: 'GitHub', value: 'github.com/desmondknunoo', href: 'https://github.com/desmondknunoo' },
    ...researchProfiles,
]

export default function ContactPage() {
    return (
        <SectionPage
            title="Contact"
            description="Reach me by email or through my public profiles. I am based in Accra, Ghana."
            collapsible={false}
        >
            <dl className="divide-y divide-rule">
                {contactLinks.map((contact) => (
                    <div
                        key={contact.label}
                        className="grid gap-2 py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center"
                    >
                        <dt className="text-sm text-ink-muted">{contact.label}</dt>
                        <dd>
                            <Link
                                href={contact.href}
                                target={contact.label === 'Email' ? undefined : '_blank'}
                                rel={contact.label === 'Email' ? undefined : 'noopener noreferrer'}
                                className="inline-flex min-h-11 items-center gap-2 text-lg font-medium text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                                {contact.value}<ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </dd>
                    </div>
                ))}
                <div className="grid gap-2 py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center">
                    <dt className="text-sm text-ink-muted">Location</dt>
                    <dd className="text-lg text-ink">Accra, Ghana</dd>
                </div>
            </dl>
        </SectionPage>
    )
}