'use client'

import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, BadgeCheck, Building2, Flag, Gauge, Gem, Handshake, HeartHandshake, ShieldCheck, TrendingUp, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { mediaUrl } from '@/lib/media'
import { useSiteContent } from '@/lib/site-content'
import { useUiCopy } from '@/lib/ui-copy'
import { cn } from '@/lib/utils'
import { EASE, Eyebrow, Magnetic, Reveal, SplitHeading } from '@/components/motion/primitives'
import { Media } from '@/components/ui/media'
/** Core Values uses the former hero network as a static visual; Services uses static imagery. */
export function Story() {
  return (
    <div id="top" className="relative bg-paper text-ink">
      <Hero />
      <About />
      <Values />
    </div>
  )
}

function Hero() {
  const { hero } = useSiteContent()
  const copy = useUiCopy()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section id="hero" ref={ref} aria-labelledby="hero-heading" className="relative flex min-h-svh items-end overflow-hidden bg-ruxin text-white lg:items-center">
      <Media
        image={hero.image}
        video={hero.video}
        alt="Ruxin consultants working together"
        className="absolute inset-0 size-full object-cover grayscale opacity-75"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ruxin/55 via-ruxin/20 to-ruxin/5" aria-hidden="true" />
      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-20 pt-[48svh] md:px-10 lg:pb-0 lg:pt-0">
        <div className="max-w-2xl xl:max-w-3xl">
          <div>
            <Eyebrow dark>{hero.eyebrow}</Eyebrow>
          </div>
          <SplitHeading
            as="h1"
            id="hero-heading"
            animateOnMount
            instant
            lines={hero.headline}
            accentLast
            accentClassName="text-ruxin"
            className="mt-7 text-balance text-[clamp(2.2rem,4.8vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
          />
          <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-ink/75 md:text-lg">{hero.body}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <a
                href={hero.primaryCta.href}
                data-analytics-location="hero"
                className="group inline-flex h-13 w-full items-center justify-center gap-3 rounded-full bg-white px-7 text-sm font-medium text-ruxin transition-colors hover:bg-cream sm:w-auto"
              >
                {hero.primaryCta.label}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={hero.secondaryCta.href}
                data-analytics-location="hero"
                className="group inline-flex h-13 w-full items-center justify-center gap-3 rounded-full border border-white/70 px-7 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ruxin sm:w-auto"
              >
                {hero.secondaryCta.label}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-sm uppercase tracking-[0.3em] text-ink/70 transition-colors hover:text-ink lg:flex"
      >
        {copy.scroll}
        <ArrowDown className="size-3.5 motion-safe:animate-bounce" aria-hidden="true" />
      </motion.a>
    </section>
  )
}

function About() {
  const { about } = useSiteContent()
  const copy = useUiCopy()
  const reduce = useReducedMotion()
  const stageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start end', 'end start'] })
  const yMain = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40])
  const ySecond = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-30, 50])

  return (
    <section id="about" aria-labelledby="about-heading" className="relative isolate overflow-hidden bg-cream">
      <div className="pointer-events-none absolute -right-32 top-24 -z-10 size-[520px] rounded-full bg-ruxin/10 blur-3xl" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-28 text-ink md:px-10 md:py-36">
        <div className="max-w-xl lg:max-w-[34rem]">
          <Reveal>
            <Eyebrow>{about.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading
            id="about-heading"
            lines={about.headline}
            accentLast
            accentClassName="text-ruxin"
            className="mt-7 text-balance text-[clamp(2.2rem,4.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
          />
          <Reveal delay={0.2}>
            <p className="mt-8 text-pretty text-base leading-relaxed text-ink/70 md:text-lg">{about.body}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-8 space-y-4 text-pretty text-sm leading-relaxed text-ink/70 md:text-base">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <ol className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm uppercase tracking-[0.18em] text-ink/70">
              {about.stages.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className={i === about.stages.length - 1 ? 'text-ruxin' : ''}>{s}</span>
                  {i < about.stages.length - 1 && <ArrowRight className="size-3" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="mt-16 grid items-center gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-20">
          <div ref={stageRef} className="relative mx-auto w-full max-w-xl pb-16 lg:col-span-6 lg:max-w-none lg:pb-20">
            <Reveal>
              <motion.figure style={{ y: yMain }} className="relative w-[82%] overflow-hidden rounded-[1.75rem] border-t-8 border-ruxin bg-white shadow-[0_28px_60px_-36px_rgba(130,7,16,0.45)]">
                <img src={mediaUrl(about.image)} alt="Business consultants collaborating around a table" className="aspect-[4/5] w-full object-cover" />
              </motion.figure>
            </Reveal>
            {about.visionImage && (
              <motion.div
                style={{ y: ySecond }}
                className="absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-[1.5rem] border-4 border-cream shadow-[0_28px_60px_-30px_rgba(130,7,16,0.5)]"
              >
                <img src={mediaUrl(about.visionImage)} alt="A client meeting at Ruxin" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" />
              </motion.div>
            )}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7, ease: EASE }}
              className="absolute left-[62%] top-6 flex size-28 items-center justify-center rounded-full bg-ruxin p-4 text-center text-[10px] font-medium uppercase leading-snug tracking-[0.16em] text-white shadow-[0_20px_40px_-20px_rgba(130,7,16,0.7)] md:size-36 md:text-[11px]"
            >
              <motion.span
                aria-hidden="true"
                className="absolute inset-1.5 rounded-full border border-dashed border-white/40"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
              />
              <span className="relative">{copy.oneTrustedPartner}</span>
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="space-y-4 text-pretty text-sm leading-relaxed text-ink/65 md:text-base">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
            <JourneySteps stages={about.stages} />
            <PurposeCards />
          </div>
        </div>
      </div>
    </section>
  )
}

function JourneySteps({ stages }: { stages: string[] }) {
  const [hovered, setHovered] = useState<number | null>(null)
  const ref = useRef<HTMLOListElement>(null)
  const seen = useInView(ref, { once: true, margin: '-15% 0px' })
  const last = stages.length - 1
  const lit = hovered ?? last

  return (
    <Reveal delay={0.15}>
      <ol ref={ref} className="relative mt-12 grid" style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}>
        <span
          className="absolute top-5 h-px bg-ink/15"
          style={{ left: `${50 / stages.length}%`, right: `${50 / stages.length}%` }}
          aria-hidden="true"
        >
          <motion.span
            className="block h-full bg-ruxin"
            initial={{ width: 0 }}
            animate={{ width: seen ? `${(lit / Math.max(last, 1)) * 100}%` : 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          />
        </span>
        {stages.map((stage, i) => (
          <li
            key={stage}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="relative flex flex-col items-center gap-3 text-center"
          >
            <span
              className={cn(
                'relative flex size-10 items-center justify-center rounded-full border font-mono text-xs transition-all duration-500',
                i <= lit ? 'scale-105 border-ruxin bg-ruxin text-white' : 'border-ink/20 bg-cream text-ink/50',
              )}
            >
              {i + 1}
            </span>
            <span className={cn('font-mono text-[11px] uppercase tracking-[0.18em] transition-colors', i <= lit ? 'text-ruxin' : 'text-ink/60')}>{stage}</span>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}

function PurposeCards() {
  const { about } = useSiteContent()
  const panels = [
    { id: 'vision', title: about.vision.title, body: about.vision.body },
    { id: 'mission', title: about.mission.title, body: about.mission.body },
  ]

  return (
    <div className="mt-10 max-w-lg">
      <div role="tablist" aria-label="Vision and mission" onKeyDown={onKeyDown} className="inline-flex rounded-full bg-white/80 p-1 ring-1 ring-ink/10">
        {panels.map((panel) => {
          const selected = panel.id === active.id
          return (
            <button
              key={panel.id}
              id={`purpose-tab-${panel.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="purpose-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(panel.id)}
              className={cn(
                'relative rounded-full px-5 py-2 text-sm font-medium transition-colors',
                selected ? 'text-white' : 'text-ink/70 hover:text-ink',
              )}
            >
              {selected && (
                <motion.span
                  layoutId="purpose-pill"
                  className="absolute inset-0 rounded-full bg-ruxin"
                  transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative">{panel.title}</span>
            </button>
          )
        })}
      </div>
      <div id="purpose-panel" role="tabpanel" aria-labelledby={`purpose-tab-${active.id}`} className="relative mt-5 min-h-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={active.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="text-pretty text-base leading-relaxed text-ink/75"
          >
            {active.body}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}

const valueIcons: LucideIcon[] = [ShieldCheck, Gauge, HeartHandshake, BadgeCheck, Handshake, TrendingUp]
const VALUE_CYCLE_MS = 4500

function Values() {
  const { about } = useSiteContent()
  const copy = useUiCopy()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-20% 0px' })
  const [active, setActive] = useState(0)
  const [hovering, setHovering] = useState(false)
  const values = about.values
  const running = inView && !hovering && !reduce

  useEffect(() => {
    if (!running || values.length === 0) return
    const id = setTimeout(() => setActive((i) => (i + 1) % values.length), VALUE_CYCLE_MS)
    return () => clearTimeout(id)
  }, [running, active, values.length])

  const current = values[active] ?? values[0]

  return (
    <section aria-labelledby="values-heading" className="relative">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10">
        <div className="max-w-xl lg:max-w-[34rem]">
          <Reveal>
            <Eyebrow>Our core values</Eyebrow>
          </Reveal>
          <SplitHeading
            id="values-heading"
            lines={['How we work', 'with every client.']}
            accentLast
            accentClassName="text-ruxin"
            className="mt-7 text-balance text-[clamp(2.2rem,4.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
          />
          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {about.values.map((value, index) => (
              <Reveal key={value.title} as="li" delay={index * 0.05}>
                <h3 className="font-mono text-sm uppercase tracking-[0.18em] text-ruxin">{value.title}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-ink/70">{value.body}</p>
              </Reveal>
            ))}
          </ul>
          {photos.length > 0 && (
            <div className="mt-12">
              <ValueCollage photos={photos} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function ValueOrbit({
  values,
  active,
  onSelect,
  current,
  reduce,
}: {
  values: { title: string; body: string }[]
  active: number
  onSelect: (i: number) => void
  current?: { title: string; body: string }
  reduce: boolean
}) {
  const count = values.length || 1
  const point = (i: number, radius: number) => {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2
    return { x: 50 + Math.cos(angle) * radius, y: 50 + Math.sin(angle) * radius }
  }
  const target = point(active, 40)

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-[6%] rounded-full bg-gradient-to-br from-ruxin/12 via-ruxin/5 to-transparent blur-2xl" aria-hidden="true" />

      <motion.div
        aria-hidden="true"
        className="absolute inset-[10%] rounded-full border border-dashed border-ruxin/30"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 90, ease: 'linear', repeat: Infinity }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-[24%] rounded-full border border-ruxin/20"
        animate={reduce ? undefined : { rotate: -360 }}
        transition={{ duration: 120, ease: 'linear', repeat: Infinity }}
      >
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ruxin/60" />
        <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-ruxin/40" />
      </motion.div>

function ServicesIntro() {
  const { services } = useSiteContent()
  return (
    <section id="services-intro" aria-labelledby="services-heading" className="relative">
      <div className="mx-auto flex min-h-[110svh] max-w-[1440px] flex-col justify-center px-5 py-28 md:px-10">
        <div className="max-w-xl">
          <Reveal>
            <Eyebrow dark>Our services</Eyebrow>
          </Reveal>
          <SplitHeading
            id="services-heading"
            lines={['Essential support,', 'under one roof.']}
            accentLast
            accentClassName="text-ruxin"
            className="mt-7 text-balance text-[clamp(2.2rem,4.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
          />
          <Reveal delay={0.2}>
            <p className="mt-8 text-lg text-ink/70 md:text-xl">
              Five services. <span className="text-ink">One reliable partner.</span>
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <ul className="mt-12 flex flex-col border-t border-ink/10">
              {services.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    onClick={() => window.dispatchEvent(new CustomEvent('ruxin:service', { detail: s.id }))}
                    className="group flex items-center justify-between border-b border-ink/10 py-4 text-sm text-ink/70 transition-colors hover:text-ink"
                  >
                    <span className="flex items-center gap-5">
                      <span className="flex size-7 items-center justify-center bg-ruxin font-mono text-sm text-white">
                        {s.number}
                      </span>
                      {s.name}
                    </span>
                    <span className="font-mono text-sm uppercase tracking-[0.18em] text-ink/70">
                      {s.concept.join(' → ')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
