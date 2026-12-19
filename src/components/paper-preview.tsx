'use client'

import Image from 'next/image'
import { useState } from 'react'

type PaperPreviewProps = {
    slug: string
    title: string
    pages: number
    width: number
    height: number
}

export function PaperPreview({ slug, title, pages, width, height }: PaperPreviewProps) {
    const [page, setPage] = useState(1)
    const buttonClass = 'min-h-11 border border-rule px-3 text-sm hover:border-ink disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

    return (
        <figure className="max-w-4xl">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3" role="group" aria-label={`Page controls for ${title}`}>
                <button type="button" className={buttonClass} disabled={page === 1} onClick={() => setPage(page - 1)}>
                    Previous page
                </button>
                <span role="status" className="text-sm tabular-nums">Page {page} of {pages}</span>
                <button type="button" className={buttonClass} disabled={page === pages} onClick={() => setPage(page + 1)}>
                    Next page
                </button>
            </div>
            <Image
                src={`/paper-previews/${slug}/${page}.webp`}
                alt={`${title}, page ${page} of ${pages}`}
                width={width}
                height={height}
                unoptimized
                draggable={false}
                className="h-auto w-full border border-rule bg-white"
            />
        </figure>
    )
}
