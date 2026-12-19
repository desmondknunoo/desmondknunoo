import Image from "next/image";
import Link from "next/link";

const plates = [
    {
        src: "/images/stories/vtis-2026-speaker.webp",
        alt: "Desmond presenting STEMBOTIKS at the Volta Tech & Innovation Summit",
        caption: "STEMBOTIKS at VTIS 2026",
        href: "/featured#vtis-2026",
        rotate: "-2.5deg",
        position: "md:left-0 md:top-0 md:w-[30%]",
    },
    {
        src: "/images/stories/grc-2026-team.webp",
        alt: "Desmond with the blue-shirt team and their trophies at the 2026 Ghana Robotics Competition",
        caption: "GRC 2026 · Second place",
        href: "/featured#robotics-2026",
        rotate: "2deg",
        position: "md:left-[33%] md:top-[5%] md:w-[30%]",
    },
    {
        src: "/images/stories/galaxy-judges.webp",
        alt: "Desmond with fellow judges at Galaxy International School’s Science and Makers’ Fair",
        caption: "Science & Makers’ Fair · Judging",
        href: "/featured#galaxy-science-fair",
        rotate: "-1.5deg",
        position: "md:right-0 md:top-0 md:w-[32%]",
    },
    {
        src: "/images/stories/etc-8.webp",
        alt: "Desmond guiding learners at Lancaster University Ghana’s Emerging Technologies Bootcamp",
        caption: "Lancaster · KGL Bootcamp",
        href: "/trainings#emerging-technologies-bootcamp-kgl",
        rotate: "2deg",
        position: "md:left-[3%] md:bottom-0 md:w-[32%]",
    },
    {
        src: "/images/stories/grc-2025-rising-star.webp",
        alt: "Lancaster University Ghana’s Team Ségulla with the Rising Star trophy",
        caption: "GRC 2025 · Rising Star Award",
        href: "/featured#robotics-2025",
        rotate: "-2deg",
        position: "md:left-[38%] md:bottom-[4%] md:w-[26%]",
    },
    {
        src: "/images/stories/stanbic-1.webp",
        alt: "Desmond with the second Emerging Technologies Bootcamp cohort at Stanbic",
        caption: "Lancaster · Stanbic Bootcamp",
        href: "/trainings#emerging-technologies-bootcamp-2026",
        rotate: "1.5deg",
        position: "md:right-[2%] md:bottom-0 md:w-[30%]",
    },
];

export function PhotoBoard() {
    return (
        <section aria-label="Photographs from my work" className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="relative border-l border-accent pl-5 md:h-[38rem] md:pl-10 lg:h-[44rem]">
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:block">
                    {plates.map((plate) => (
                        <Link
                            key={plate.src}
                            href={plate.href}
                            style={{ transform: `rotate(${plate.rotate})` }}
                            className={`group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-paper md:absolute ${plate.position}`}
                        >
                            <figure className="border border-rule bg-paper-raised p-1.5 transition-colors group-hover:border-ink">
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <Image
                                        src={plate.src}
                                        alt={plate.alt}
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 45vw, 32vw"
                                        className="object-cover"
                                    />
                                </div>
                                <figcaption className="font-display mt-2 px-1 pb-1 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                                    {plate.caption}
                                </figcaption>
                            </figure>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
