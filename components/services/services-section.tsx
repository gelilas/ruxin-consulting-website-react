'use client'

import { useReducedMotion } from 'motion/react'
import { ArrowRight, Briefcase } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { type ServiceId } from '@/lib/content'
import { trackAnalytics } from '@/lib/analytics'
import { useSiteContent } from '@/lib/site-content'
import { useUiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'
import { EASE, Eyebrow, Reveal, SplitHeading } from '@/components/motion/primitives'
import { Media } from '@/components/ui/media'
import { ConsultingVisual } from './visuals/consulting-visual'
import { FinanceVisual } from './visuals/finance-visual'
import { LegalVisual } from './visuals/legal-visual'
import { LogisticsVisual } from './visuals/logistics-visual'
import { RecruitmentVisual } from './visuals/recruitment-visual'

const visuals: Record<ServiceId, ComponentType> = {
  consulting: ConsultingVisual,
  logistics: LogisticsVisual,
  recruitment: RecruitmentVisual,
  finance: FinanceVisual,
  legal: LegalVisual,
}

/**
 * Collapsed-rail tints. The brand is only three colours, so panels are
 * separated by depth within the red range rather than by hue.
 */
const railTints = [
  'color-mix(in srgb, var(--brand-wine-red) 94%, black)',
  'var(--brand-wine-red)',
  'color-mix(in srgb, var(--brand-bright-red) 85%, var(--brand-wine-red))',
  'color-mix(in srgb, var(--brand-wine-red) 65%, var(--brand-bright-red))',
  'var(--brand-bright-red)',
  'color-mix(in srgb, var(--brand-bright-red) 80%, black)',
]

const PANEL_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'
/** Width of a closed rail. Wide enough for vertical text plus breathing room. */
const RAIL = '5.25rem'

export function ServicesSection() {
  const { services } = useSiteContent()
  const copy = useUiCopy()
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const stacked = useRef(false)

  // Page scrolls normally: cards change only on click / keyboard, never on scroll or hover.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => {
      stacked.current = mq.matches
      // Desktop rails always keep one panel open.
      if (!mq.matches) setIndex((prev) => (prev < 0 ? 0 : prev))
    }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const select = useCallback(
    (i: number, fromUser = true) => {
      if (services.length === 0) return
      const bounded = (i + services.length) % services.length
      if (fromUser) {
        const service = services[bounded]
        if (service) trackAnalytics('service_interest', { service: service.id })
      }
      setIndex(bounded)
      // On mobile the cards stack: once the previous one collapses, bring the opened one into view.
      if (fromUser && stacked.current) {
        window.setTimeout(() => {
          const el = document.getElementById(`service-panel-${services[bounded].id}`)
          if (!el) return
          const top = el.getBoundingClientRect().top + window.scrollY - 88
          window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
        }, 580)
      }
    },
    [services, reduce],
  )

  const service = services[index] ?? services[0]

  useEffect(() => {
    if (service && index >= 0) trackAnalytics('service_viewed', { service: service.id })
  }, [service?.id, index >= 0])

  useEffect(() => {
    const onSelect = (event: Event) => {
      const id = (event as CustomEvent<ServiceId>).detail
      const i = services.findIndex((s) => s.id === id)
      if (i >= 0) select(i)
    }
    window.addEventListener('ruxin:service', onSelect)
    return () => window.removeEventListener('ruxin:service', onSelect)
  }, [select, services])

  const onKeyDown = (event: React.KeyboardEvent) => {
    const steps: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    if (!(event.key in steps)) return
    event.preventDefault()
    const next = (index + steps[event.key] + services.length) % services.length
    select(next)
    document.getElementById(`service-panel-${services[next].id}`)?.focus()
  }

  if (!service) return null

  const header = (
    <div className="mx-auto max-w-[1600px] px-5 md:px-10">
      <div className="max-w-3xl">
        <Reveal>
          <Eyebrow icon={Briefcase}>{copy.services}</Eyebrow>
        </Reveal>
        <SplitHeading
          lines={copy.essentialSupport}
          accentLast
          accentClassName="text-ruxin"
          className="mt-7 text-balance text-[clamp(2.2rem,4.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
        />
        <Reveal delay={0.2}>
          <p className="mt-6 text-lg text-ink/65 md:text-xl">{copy.servicesLead}</p>
        </Reveal>
      </div>
    </div>
  )

      <div className="relative mx-auto max-w-[1440px] px-5 pt-10 md:px-10">
        <div className="flex items-end justify-between border-b border-ink/10 pb-6">
          <p className="font-mono text-sm uppercase tracking-[0.22em] text-ink/70">Capabilities</p>
          <div className="flex items-center gap-4">
            <p className="font-mono text-sm tracking-[0.2em] text-ink/70" aria-live="polite">
              <span className="text-ink">{service.number}</span> / {String(services.length).padStart(2, '0')}
            </p>
            {!reduce && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="flex size-8 items-center justify-center rounded-full border border-ink/15 text-ink/70 transition-colors hover:border-ink/40 hover:text-ink"
                aria-label={playing ? 'Pause service rotation' : 'Play service rotation'}
              >
                {item.image || item.video ? (
                  <Media image={item.image} video={item.video} paused={!isActive} className="size-full object-cover" />
                ) : (
                  <Visual />
                )}
              </span>
              <span
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10"
                aria-hidden="true"
              />

        <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Navigation */}
          <div className="lg:col-span-4">
            <div
              role="tablist"
              aria-label="Ruxin services"
              aria-orientation="vertical"
              onKeyDown={onTabKey}
              className="no-scrollbar -mx-5 flex snap-x gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
            >
              {services.map((s, i) => {
                const isActive = i === index
                return (
                  <button
                    key={s.id}
                    id={`service-tab-${s.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls="service-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => select(i)}
                    onMouseEnter={() => hoverSelect(i)}
                    onMouseLeave={cancelHover}
                    className={cn(
                      'group relative flex shrink-0 snap-start items-center gap-3 rounded-full border px-4 py-2.5 text-left transition-colors lg:gap-6 lg:rounded-none lg:border-0 lg:border-b lg:border-ink/10 lg:px-0 lg:py-6',
                      isActive
                        ? 'border-ruxin bg-ruxin text-white lg:px-5'
                        : 'border-ink/15 text-ink/70 hover:border-ink/30',
                    )}
                  >
                    <span
                      className={cn(
                        'font-mono text-sm transition-colors',
                        isActive ? 'text-white' : 'text-ink/70',
                      )}
                    >
                      {s.number}
                    </span>
                    <span className={cn('hidden h-px w-6 lg:block', isActive ? 'bg-white/40' : 'bg-ink/20')} aria-hidden="true" />
                    <span
                      className={cn(
                        'text-sm font-medium transition-all duration-500 lg:text-[clamp(1.5rem,2.4vw,2.25rem)] lg:font-semibold lg:tracking-tight',
                        isActive ? 'text-white lg:translate-x-1' : 'text-ink/70 group-hover:text-ink/80',
                      )}
                    >
                      {s.name}
                    </span>
                    {item.capabilities.length > 0 && (
                      <span className="mt-6 hidden flex-wrap gap-2 lg:flex">
                        {item.capabilities.slice(0, 4).map((capability) => (
                          <span
                            key={capability}
                            className="rounded-full border border-white/30 px-3.5 py-1.5 text-xs text-white/90"
                          >
                            {capability}
                          </span>
                        ))}
                      </span>
                    )}
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white">
                      {copy.discuss} {item.name.toLowerCase()}
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </span>

                  {/* Circular affordance, as in the reference. */}
                  <span
                    className="hidden size-24 shrink-0 items-center justify-center rounded-full border border-white/40 text-sm text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-ink xl:flex"
                    aria-hidden="true"
                  >
                    Explore
                  </span>
                </span>
              </span>
            </button>
          )
        })}
      </div>

function ServiceDetails({ index }: { index: number }) {
  const { services } = useSiteContent()
  const s = services[index]
  if (!s) return null
  return (
    <div>
      <h3 className="text-balance text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{s.title}</h3>
      <p className="mt-4 max-w-md text-pretty leading-relaxed text-ink/70">{s.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {s.capabilities.map((c) => (
          <li key={c} className="rounded-full border border-ink/12 px-3 py-1.5 text-xs text-ink/70">
            {c}
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-8 hover:underline"
      >
        Discuss {s.name.toLowerCase()}
        <ArrowRight className="size-4 text-ruxin transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </a>
    </div>
  )
}

function ConceptChain({ index }: { index: number }) {
  const { services } = useSiteContent()
  const s = services[index]
  if (!s) return null
  return (
    <div className="mt-4 flex items-center justify-between gap-4 font-mono text-sm uppercase tracking-[0.18em] text-ink/70 md:text-sm">
      <AnimatePresence mode="wait">
        <motion.ol
          key={s.id}
          className="flex flex-wrap items-center gap-x-3 gap-y-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {s.concept.map((c, i) => (
            <li key={c} className="flex items-center gap-3">
              <span className={i === s.concept.length - 1 ? 'text-ruxin' : 'text-ink/70'}>{c}</span>
              {i < s.concept.length - 1 && <span aria-hidden="true">{'→'}</span>}
            </li>
          ))}
        </ol>
        <a href="#contact" className="shrink-0 underline-offset-4 transition-colors hover:text-ruxin hover:underline">
          {copy.discuss}
        </a>
      </div>
    </div>
  )

  return (
    <section id="services" aria-label={copy.services} className="bg-stone py-24 text-ink md:py-32">
      {header}
      <div className="mt-12">{accordion}</div>
    </section>
  )
}
