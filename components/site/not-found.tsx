'use client'

import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '@/lib/seo'

/**
 * Unknown URLs used to redirect silently to the home page, which makes every
 * mistyped or stale link look like a duplicate of the homepage to a search
 * engine. A real "not found" page, marked noindex, lets them be dropped.
 */
export function NotFoundPage() {
  usePageMeta({
    title: 'Page not found | Ruxin Consulting',
    description: 'This page could not be found.',
    path: '/',
    noindex: true,
  })

  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-40 text-ink md:px-10">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ruxin">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">We could not find that page.</h1>
      <p className="mt-4 max-w-xl text-ink/65">The link may be out of date, or the page may have moved.</p>
      <Link to="/" className="mt-8 inline-flex items-center gap-2 text-ruxin underline underline-offset-4">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to the home page
      </Link>
    </div>
  )
}
