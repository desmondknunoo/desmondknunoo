import Image from "next/image";
import Link from "next/link";
import { landingHighlights } from "@/lib/landing-highlights";

export function LatestRow() {
    return (
        <section aria-labelledby="latest-heading" className="mx-auto max-w-7xl px-6 pt-14 md:px-12 md:pt-20">
            <h2 id="latest-heading" className="border-t border-rule pt-5 font-display text-[12px] uppercase tracking-[0.22em] text-ink">
                The latest
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 md:gap-x-5 lg:grid-cols-4 xl:gap-x-6">
                {landingHighlights.map((item) => (
                    <li key={item.link} className="min-w-0">
                        <Link
                            href={item.link}
                            className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
                        >
                            <div className="relative aspect-video overflow-hidden border border-rule bg-paper-raised transition-colors group-hover:border-ink">
                                <Image
                                    src={item.thumbnail}
                                    alt=""
                                    fill
                                    sizes="(max-width: 1023px) 50vw, 25vw"
                                    style={{ objectPosition: item.position }}
                                    className="object-cover"
                                />
                            </div>
                            <p className="mt-2 text-sm leading-snug text-ink underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent sm:text-base">
                                {item.title}
                            </p>
                            <p className="font-display mt-1 text-[10px] uppercase tracking-[0.16em] text-ink-muted">{item.date}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
