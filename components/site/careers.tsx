'use client'

import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Briefcase, Clock, MapPin, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Job } from '@/lib/content'
import { useSiteContent } from '@/lib/site-content'
import { usePageMeta } from '@/lib/seo'
import { useUiCopy } from '@/lib/ui-copy'
import { EASE, Eyebrow, Reveal, SplitHeading } from '@/components/motion/primitives'
import { JobApplicationForm } from '@/components/site/job-application'
import { motion } from 'motion/react'

export function Careers() {
  const { careers } = useSiteContent()
  const copy = useUiCopy()

  return (
    <section id="careers" aria-labelledby="careers-heading" className="relative overflow-hidden bg-stone py-24 text-ink md:py-36">
      <div className="pointer-events-none absolute inset-0 grid-fine-dark opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow icon={Users} dark>{copy.careers}</Eyebrow>
            </Reveal>
            <SplitHeading
              id="careers-heading"
              lines={[careers.headline]}
              accentLast
              className="mt-7 text-balance text-[clamp(2.2rem,4.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
            />
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-ink/70">{careers.body}</p>
            </Reveal>
            <Reveal delay={0.25}>
              <ul className="mt-10 space-y-3 border-t border-ink/10 pt-8">
                {careers.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-sm text-ink/70">
                    <CheckCircle2 className="size-4 shrink-0 text-ruxin" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="flex items-center justify-between border-b border-ink/10 pb-4 font-mono text-sm uppercase tracking-[0.2em] text-ink/70">
                <span>Open positions</span>
                <span>{String(careers.jobs.length).padStart(2, '0')} roles</span>
              </p>
            </Reveal>
            <ul>
              {careers.jobs.map((j, i) => (
                <Reveal as="li" key={j.id} delay={i * 0.06}>
                  <button
                    type="button"
                    onClick={(e) => {
                      lastTrigger.current = e.currentTarget
                      setJob(j)
                    }}
                    className="group relative flex w-full flex-col gap-4 overflow-hidden border-b border-ink/10 py-7 text-left md:flex-row md:items-center md:justify-between"
                    aria-haspopup="dialog"
                  >
                    <span className="absolute inset-0 origin-left scale-x-0 bg-ruxin/[0.06] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" aria-hidden="true" />
                    <span className="relative">
                      <span className="flex items-center gap-3 font-mono text-sm uppercase tracking-[0.18em] text-ruxin">
                        {j.department}
                      </span>
                      <span className="mt-2 block text-xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-2xl">
                        {j.title}
                      </span>
                      <span className="mt-2 block max-w-lg text-sm text-ink/70">{j.summary}</span>
                    </span>
                    <span className="relative flex shrink-0 items-center gap-5 text-xs text-ink/70">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {j.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {j.type}
                      </span>
                      <span className="flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-ruxin group-hover:bg-ruxin group-hover:text-white">
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function JobRow({ job }: { job: Job }) {
  return (
    <Link
      to={`/careers/${job.id}`}
      className="group relative flex w-full flex-col gap-4 overflow-hidden border-b border-ink/10 py-7 text-left md:flex-row md:items-center md:justify-between"
    >
      <span className="absolute inset-0 origin-left scale-x-0 bg-ruxin/[0.06] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" aria-hidden="true" />
      <span className="relative">
        <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ruxin">
          {job.department}
        </span>
        <span className="mt-2 block text-xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-2xl">
          {job.title}
        </span>
        <span className="mt-2 block max-w-lg text-sm text-ink/70">{job.summary}</span>
      </span>
      <span className="relative flex shrink-0 items-center gap-5 text-xs text-ink/70">
        <span className="flex items-center gap-1.5">
          <MapPin className="size-3.5" aria-hidden="true" />
          {job.location}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="size-3.5" aria-hidden="true" />
          {job.type}
        </span>
        <span className="flex size-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-ruxin group-hover:bg-ruxin group-hover:text-white">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </span>
    </Link>
  )
}

/* ------------------------------------------------------------- listing page */

export function CareersPage() {
  const { careers } = useSiteContent()
  const copy = useUiCopy()
  usePageMeta({
    title: 'Careers | Ruxin Consulting, Addis Ababa',
    description: careers.body,
    path: '/careers',
  })

  return (
    <div className="bg-paper pb-24 pt-32 text-ink md:pb-32 md:pt-40">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <Eyebrow icon={Users}>{copy.careers}</Eyebrow>
        <SplitHeading
          as="h1"
          lines={[careers.headline]}
          accentLast
          accentClassName="text-ruxin"
          className="mt-7 max-w-4xl text-balance text-[clamp(2.4rem,5vw,5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
        />
        <p className="mt-6 max-w-2xl text-pretty text-lg text-ink/65">{careers.body}</p>

        <ul className="mt-10 flex flex-wrap gap-3">
          {careers.benefits.map((benefit) => (
            <li key={benefit} className="rounded-full border border-ink/12 px-4 py-2 text-sm text-ink/70">
              {benefit}
            </li>
          ))}
        </ul>

        <h2 className="mt-16 flex items-center justify-between border-b border-ink/10 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/65">
          <span>{copy.openPositions}</span>
          <span>
            {String(careers.jobs.length).padStart(2, '0')} {copy.roles}
          </span>
        </h2>
        {careers.jobs.length === 0 ? (
          <p className="mt-8 text-ink/60">
            No open positions right now. We still welcome speculative applications —{' '}
            <Link to="/#contact" className="text-ruxin underline underline-offset-4">
              get in touch
            </Link>
            .
          </p>
        ) : (
          <ul>
            {careers.jobs.map((job, i) => (
              <Reveal as="li" key={job.id} delay={i * 0.06}>
                <JobRow job={job} />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- detail page */

export function JobDetailPage() {
  const { jobId } = useParams()
  const { careers } = useSiteContent()
  const job = careers.jobs.find((item) => item.id === jobId)
  usePageMeta(
    job
      ? { title: `${job.title} | Careers at Ruxin Consulting`, description: job.summary, path: `/careers/${job.id}` }
      : { title: 'Position not found | Ruxin Consulting', path: '/careers', noindex: true },
  )

  if (!job) {
    return (
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-40 text-ink md:px-10">
        <h1 className="text-3xl font-semibold tracking-tight">We could not find that role.</h1>
        <p className="mt-4 text-ink/65">It may have been filled or the link may be out of date.</p>
        <Link to="/careers" className="mt-8 inline-flex items-center gap-2 text-ruxin underline underline-offset-4">
          <ArrowLeft className="size-4" aria-hidden="true" />
          See all open positions
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-paper pb-24 text-ink md:pb-32">
      <header className="bg-ruxin pb-16 pt-32 text-white md:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto max-w-[1440px] px-5 md:px-10"
        >
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-white"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/8 bg-cream/90 px-6 py-4 backdrop-blur md:px-10">
              <p className="font-mono text-sm uppercase tracking-[0.2em] text-ruxin">{job.department}</p>
              <button
                type="button"
                onClick={onClose}
                className="flex size-10 items-center justify-center rounded-full border border-ink/12 transition-colors hover:bg-ink hover:text-white"
                aria-label="Close job details"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="flex-1 px-6 py-10 md:px-10">
              <h3 id="job-title" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                {job.title}
              </h3>
              <div className="mt-6 flex flex-wrap gap-2 text-xs text-ink/70">
                {[
                  { icon: Briefcase, label: job.department },
                  { icon: MapPin, label: job.location },
                  { icon: Clock, label: job.type },
                ].map(({ icon: Icon, label }) => (
                  <span key={label} className="flex items-center gap-1.5 rounded-full border border-ink/10 px-3 py-1.5">
                    <Icon className="size-3.5" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
              <p className="mt-8 text-pretty leading-relaxed text-ink/70">{job.description}</p>
              <DrawerList title="Responsibilities" items={job.responsibilities} />
              <DrawerList title="Requirements" items={job.requirements} />
              <DrawerList title="Benefits" items={careers.benefits} />
            </div>
            <div className="sticky bottom-0 border-t border-ink/8 bg-cream px-6 py-5 md:px-10">
              <a
                href={`mailto:careers@ruxinconsulting.com?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                className="group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ruxin text-sm font-medium text-white transition-colors hover:bg-ruxin-bright"
              >
                Apply for this role
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </article>
  )
}

function JobList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null
  return (
    <div className="mt-10">
      <h4 className="font-mono text-sm uppercase tracking-[0.2em] text-ink/70">{title}</h4>
      <ul className="mt-4 divide-y divide-ink/8 border-y border-ink/8">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-pretty leading-relaxed text-ink/75">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ruxin" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
