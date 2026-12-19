import type { Metadata } from 'next'
import { LightboxGallery } from '@/components/lightbox-gallery'
import { etcOpeningPhotos, robotics2024Photos, robotics2026Photos, galaxyPhotos } from '@/lib/story-images'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CollapsibleSection } from '@/components/collapsible-section'
import { SectionPage } from '@/components/section-page'
import { coveredTrainings, etcOpeningCoverage } from '@/lib/programme-coverage'
import { ProgrammeCoverageLinks } from '@/components/programme-coverage-links'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
    title: 'Featured',
    description: "Programme coverage, event highlights and recognition from Desmond Kwame Nunoo's work in technology and STEM education in Ghana.",
    path: '/featured',
})

export default function FeaturedPage() {
    return (
        <SectionPage
            title="Featured"
            description="Programme coverage, event highlights, and recognition from my work in technology and education."
        >
            <CollapsibleSection
                id="vtis-2026"
                title="Presenting STEMBOTIKS at VTIS 2026"
                summaryDescription="Volta Tech & Innovation Summit · Ho, Ghana · December 2026"
                className="py-8"
                summaryClassName="py-0"
                contentClassName="mt-4 pb-0"
            >
                <p className="max-w-3xl leading-7 text-ink">
                    I presented five free STEMBOTIKS learning tools for children and teens at the Volta Tech &amp; Innovation Summit. Learners can train machine learning models, design parts in 3D, test microcontroller programs in a simulator, follow guided lessons, and build projects with block-based code.
                </p>
                <div className="mt-6">
                    <LightboxGallery images={[
                        { src: '/images/stories/vtis-2026-speaker.webp', alt: 'Desmond Kwame Nunoo speaking in front of the VTIS 2026 banner' },
                        { src: '/images/stories/vtis-2026-slides.webp', alt: 'Desmond presenting InnoKit robotics examples on stage' },
                        { src: '/images/stories/vtis-2026-demo.webp', alt: 'Desmond working with summit participants around a laptop' },
                        { src: '/images/stories/vtis-2026-team.webp', alt: 'The InnoKit group at the Volta Tech & Innovation Summit' },
                        { src: '/images/stories/vtis-2026-stembotiks.webp', alt: 'Desmond presenting STEMBOTIKS on stage at VTIS 2026' },
                    ]} />
                </div>
                <ul aria-label="STEMBOTIKS learning tools" className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                    {[
                        ['Machine learning', 'https://ml.stembotiks.com'],
                        ['3D design', 'https://cad.stembotiks.com'],
                        ['Simulator', 'https://sim.stembotiks.com'],
                        ['Guided lessons', 'https://learn.stembotiks.com'],
                        ['Block-based coding', 'https://code.stembotiks.com'],
                    ].map(([label, url]) => (
                        <li key={url}>
                            <Link href={url} className="inline-flex min-h-11 items-center gap-2 text-sm underline decoration-ink/40 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                                {label} <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                            </Link>
                        </li>
                    ))}
                </ul>
                <ProgrammeCoverageLinks articles={[
                    { title: 'Read my summit post', publisher: 'LinkedIn', href: 'https://lnkd.in/p/dNyTGWCm' },
                ]} />
            </CollapsibleSection>
            {coveredTrainings.map((training) => (
                <CollapsibleSection
                    key={training.id}
                    title={training.title}
                    summaryDescription={training.organization}
                    className="py-8"
                    summaryClassName="py-0"
                    contentClassName="mt-4 pb-0"
                >
                    <p className="max-w-3xl leading-7 text-ink">{training.details}</p>
                    <div className="mt-6"><LightboxGallery images={training.images} postUrl={training.coverage[0].href} sourceLabel="Read programme coverage" /></div>
                    <ProgrammeCoverageLinks articles={training.coverage} />
                    <div className="mt-4">
                        <Link
                            href={`/trainings#${training.id}`}
                            className="inline-flex min-h-11 items-center text-sm text-ink underline decoration-ink/40 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                            View training <span className="sr-only">details for {training.title}</span>
                        </Link>
                    </div>
                </CollapsibleSection>
            ))}
            <div id="etc-opening" className="scroll-mt-8"><CollapsibleSection
                title={etcOpeningCoverage.title}
                summaryDescription={etcOpeningCoverage.coverage.publisher}
                className="py-8"
                summaryClassName="py-0"
                contentClassName="mt-4 pb-0"
            >
                <p className="max-w-3xl leading-7 text-ink">{etcOpeningCoverage.details}</p>
                <div className="mt-6"><LightboxGallery images={etcOpeningPhotos} postUrl={etcOpeningCoverage.coverage.href} sourceLabel="Read the unveiling article" /></div>
                <Link
                    href={etcOpeningCoverage.coverage.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                    Read the unveiling article <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </Link>
            </CollapsibleSection>
            </div>
            <CollapsibleSection id="robotics-competitions" title="Ghana Robotics Competition 2024" summaryDescription="1st place · Stars League" className="py-8" contentClassName="mt-6 pb-0">
                <p className="mb-6 max-w-3xl leading-7 text-ink">My team, Cyber Squad, won first place in the Stars League at the 2024 Ghana Robotics Competition.</p>
                <LightboxGallery images={robotics2024Photos} />
            </CollapsibleSection>
            <CollapsibleSection id="robotics-2025" title="Ghana Robotics Competition 2025" summaryDescription="Rising Star Award · Engineers League" className="py-8" contentClassName="mt-6 pb-0">
                <p className="mb-6 max-w-3xl leading-7 text-ink">I trained Team Ségulla, a group of Lancaster University Ghana computer science students, for the 2025 Ghana Robotics Competition. The team reached the overall semifinals in its debut and won the Engineers League Rising Star Award.</p>
                <LightboxGallery
                    images={[{ src: "/images/stories/grc-2025-rising-star.webp", alt: "Lancaster University Ghana students in red shirts with the 2025 Rising Star trophy", fit: "contain" }]}
                    postUrl="https://lancaster.edu.gh/news/lancaster-university-ghana-computer-science-students-shine-at-the-ghana-robotics-competition/"
                    sourceLabel="Read Lancaster University Ghana’s coverage"
                />
            </CollapsibleSection>
            <CollapsibleSection id="robotics-2026" title="Robotics Competition 2026" summaryDescription="2nd place" className="py-8" contentClassName="mt-6 pb-0">
                <p className="mb-6 max-w-3xl leading-7 text-ink">My team finished in second place in 2026.</p>
                <LightboxGallery images={robotics2026Photos} postUrl="https://www.instagram.com/xploreleague/p/Dg7cb7ujcAk/?img_index=1" sourceLabel="Photo source: Xplore League" />
            </CollapsibleSection>
            <CollapsibleSection id="galaxy-science-fair" title="Science & Makers’ Fair — Galaxy International School (2025)" className="py-8" contentClassName="mt-4 pb-0">
                <p className="mb-6 max-w-3xl leading-7 text-ink">I represented Lancaster University Ghana as a judge at Galaxy International School’s Science &amp; Makers’ Fair and STEAM Competition 2025.</p>
                <LightboxGallery images={galaxyPhotos} postUrl="https://www.linkedin.com/feed/update/urn:li:activity:7330606104315314178/" />
            </CollapsibleSection>
            <CollapsibleSection title="Press and interviews" className="py-8">
                <p className="mt-3 max-w-2xl leading-7 text-ink-muted">
                    For press and interview enquiries, get in touch.
                </p>
                <Link
                    href="/contact"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                    Contact me <ArrowUpRight className="h-4 w-4" />
                </Link>
            </CollapsibleSection>
        </SectionPage>
    )
}
