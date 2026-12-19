'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, UsersRound } from 'lucide-react'
import { useState } from 'react'
import { mediaUrl } from '@/lib/media'
import { useSiteContent } from '@/lib/site-content'
import { useUiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'
import { EASE, Eyebrow, Reveal, SplitHeading } from '@/components/motion/primitives'

function Linkedin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function Team() {
  const { team } = useSiteContent()
  const copy = useUiCopy()
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const person = team[active] ?? team[0]

  if (!person) return null

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (active + step + team.length) % team.length
    setActive(next)
    document.getElementById(`team-tab-${next}`)?.focus()
  }

  return (
    <section id="team" aria-labelledby="team-heading" className="relative isolate overflow-hidden bg-cream py-24 text-ink md:py-36">
      <div
        className="pointer-events-none absolute -left-40 top-1/3 -z-10 size-[560px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--ruxin), transparent 65%)' }}
        aria-hidden="true"
      />
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow icon={UsersRound}>{copy.team}</Eyebrow>
            </Reveal>
            <SplitHeading
              id="team-heading"
              lines={copy.teamHeadline}
              accentLast
              accentClassName="text-ink/70"
              className="mt-7 text-balance text-[clamp(2.2rem,4.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="text-pretty leading-relaxed text-ink/70">
              Strategists, operators, analysts, and advisors — a multidisciplinary team connected by one standard: results that last.
            </p>
          </Reveal>
        </div>

        <ul className="no-scrollbar -mx-5 mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-4">
          {team.map((person, i) => (
            <Reveal as="li" key={person.name} delay={i * 0.08} className={`w-[78%] shrink-0 snap-start md:w-auto ${i % 2 === 1 ? 'lg:mt-16' : ''}`}>
              <article className="group relative">
                <div className="relative aspect-[4/5] overflow-hidden bg-paper">
                  <img
                    src={person.image}
                    alt={`Portrait of ${person.name}, ${person.role}`}
                    className="absolute inset-0 size-full object-cover"
                    initial={{ opacity: 0, scale: reduce ? 1 : 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="max-h-0 overflow-hidden text-sm leading-relaxed text-white/85 opacity-0 transition-all duration-700 group-focus-within:max-h-40 group-focus-within:opacity-100 group-hover:max-h-40 group-hover:opacity-100 max-md:max-h-40 max-md:opacity-100">
                      {person.bio}
                    </p>
                  </div>
                  <span className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-ruxin transition-transform duration-700 group-hover:scale-y-100" aria-hidden="true" />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4 transition-transform duration-500 group-hover:translate-x-1">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{person.name}</h3>
                    <p className="mt-1 text-sm text-ink/70">{person.role}</p>
                  </div>
                  {person.linkedin && (
                  <a
                    href={person.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full border border-ink/12 text-ink/70 transition-colors hover:border-ruxin hover:bg-ruxin hover:text-white"
                    aria-label={`${person.name} on LinkedIn`}
                  >
                    <Linkedin className="size-3.5" />
                  </a>
                  )}
                </div>
                <span className="mt-5 block h-px w-full bg-ink/10" aria-hidden="true">
                  <span className="block h-full w-0 bg-ruxin transition-all duration-700 group-hover:w-full" />
                </span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div role="tablist" aria-orientation="vertical" onKeyDown={onKeyDown} className="flex flex-col">
              {team.map((member, i) => {
                const isActive = i === active
                return (
                  <div key={member.name} className="border-t border-ink/15 last:border-b">
                    <button
                      id={`team-tab-${i}`}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-controls="team-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      className="group flex w-full items-center gap-5 py-6 text-left"
                    >
                      <span className={cn('font-mono text-[11px] transition-colors', isActive ? 'text-ruxin' : 'text-ink/40')}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={cn(
                          'font-heading text-2xl font-semibold tracking-tight transition-all duration-500 md:text-4xl',
                          isActive ? 'translate-x-1 text-ruxin' : 'text-ink/50 group-hover:text-ink/80',
                        )}
                      >
                        {member.name}
                      </span>
                      <span className={cn('ml-auto hidden text-right font-mono text-[11px] uppercase tracking-[0.16em] transition-colors sm:block', isActive ? 'text-ink/80' : 'text-ink/40')}>
                        {member.role}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          id="team-panel"
                          role="tabpanel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-5 pb-7 pl-10 sm:flex-row sm:items-start sm:justify-between">
                            <div className="max-w-lg">
                              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/80 sm:hidden">{member.role}</p>
                              <p className="mt-2 text-pretty leading-relaxed text-ink/70 sm:mt-0">{member.bio}</p>
                            </div>
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noreferrer"
                              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink/70 transition-colors hover:border-ruxin hover:bg-ruxin hover:text-white"
                              aria-label={`${member.name} on LinkedIn`}
                            >
                              <Linkedin className="size-4" />
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>

            <Reveal className="mt-10">
              <a
                href="#careers"
                className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-ink/15 px-6 py-5 text-white"
              >
                <img
                  src="/profile/team-collab.jpg"
                  alt=""
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-r from-ruxin/90 to-ruxin/40" aria-hidden="true" />
                <span className="relative text-lg font-semibold tracking-tight">{copy.joinTeam}</span>
                <ArrowUpRight className="relative size-5 text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
