'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLocale, useSiteContent } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { useUiCopy } from '@/lib/ui-copy'
import { EASE, Magnetic } from '@/components/motion/primitives'
import { Logo } from '@/components/site/logo'

export { Logo }

/** Smallest space kept between the logo, the menu and the buttons before the menu collapses. */
const MIN_GAP = 24

/**
 * Nav entries are a mix of in-page anchors (#about) and real routes (/events).
 * An anchor only resolves on the home page, so off-home it becomes /#about and
 * is routed rather than being a dead link.
 */
function NavItem({
  href,
  isHome,
  className,
  children,
  onClick,
  ...rest
}: {
  href: string
  isHome: boolean
  className?: string
  children: ReactNode
  onClick?: () => void
} & Record<string, unknown>) {
  const isAnchor = href.startsWith('#')

  if (isAnchor && isHome) {
    return (
      <a href={href} className={className} onClick={onClick} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <a href="#top" className={cn('group flex items-center gap-2.5', className)} aria-label="Ruxin Consulting — home">
      <span className="relative flex size-7 items-center justify-center" aria-hidden="true">
        <span
          className={cn(
            'absolute inset-0 rounded-full border transition-transform duration-500 group-hover:scale-110',
            mark === 'white' ? 'border-white/80' : 'border-ruxin/70',
          )}
        />
        <span className={cn('size-2 rounded-full', mark === 'white' ? 'bg-white' : 'bg-ruxin')} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn('text-[17px] font-bold tracking-[0.18em]', light ? 'text-white' : 'text-ink')}>RUXIN</span>
        <span className={cn('mt-1 font-mono text-[8.5px] tracking-[0.42em]', light ? 'text-mute' : 'text-ink/70')}>
          CONSULTING
        </span>
      </span>
    </a>
  )
}

export function Navbar() {
  const { navLinks } = useSiteContent()
  const { locale, setLocale } = useLocale()
  const copy = useUiCopy()
  const { scrollY } = useScroll()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLAnchorElement>(null)
  const menuRef = useRef<HTMLUListElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  // Start collapsed; the first measurement runs before the browser paints, so the
  // full row never flashes on a screen it does not fit.
  const [compact, setCompact] = useState(true)

  const isHome = pathname === '/'

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  /**
   * Whether the full menu fits depends on things a fixed breakpoint cannot know:
   * how many links the CMS has, how long their labels are (Amharic runs long),
   * the browser zoom and the window width. So measure instead of guessing: the
   * menu is always rendered (hidden when collapsed), and we compare its natural
   * width with the room left beside the logo and the buttons.
   */
  const measure = useCallback(() => {
    const nav = navRef.current
    const logo = logoRef.current
    const menu = menuRef.current
    const actions = actionsRef.current
    if (!nav || !logo || !menu || !actions) return

    const style = getComputedStyle(nav)
    const room = nav.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
    const needed = logo.offsetWidth + menu.scrollWidth + actions.offsetWidth + MIN_GAP * 2
    setCompact(needed > room)
  }, [])

  useLayoutEffect(() => {
    measure()
    const observer = new ResizeObserver(measure)
    for (const el of [navRef.current, logoRef.current, menuRef.current, actionsRef.current]) {
      if (el) observer.observe(el)
    }
    // Web fonts change label widths once they finish loading.
    void document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [measure, navLinks, locale])

  // Section highlighting only means anything on the single-page home route.
  useEffect(() => {
    if (!isHome) {
      setActive('')
      return
    }
    const ids = navLinks.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [navLinks, isHome])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Close the mobile menu whenever the route changes, or once the full menu fits again.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!compact) setOpen(false)
  }, [compact])

  const isActive = (href: string) =>
    href.startsWith('#') ? isHome && active === href.slice(1) : pathname.startsWith(href)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className="mx-auto bg-ruxin transition-all duration-500"
      >
        <nav
          ref={navRef}
          aria-label="Primary"
          className={cn(
            'mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-all duration-500 md:px-10',
            scrolled ? 'h-16' : 'h-20 md:h-24',
          )}
        >
          <Link ref={logoRef} to="/" aria-label="Ruxin Consulting home" className="shrink-0">
            <Logo light mark="white" />
          </Link>
          <ul
            ref={menuRef}
            className={cn(
              'items-center gap-1 whitespace-nowrap',
              // Collapsed: still laid out (so it can be measured) but invisible and off-screen.
              compact ? 'invisible absolute -left-[9999px] top-0 flex w-max' : 'flex',
            )}
          >
            {navLinks.map((link) => {
              const current = isActive(link.href)
              return (
                <li key={link.href}>
                  <NavItem
                    href={link.href}
                    isHome={isHome}
                    className={cn(
                      'relative px-3 py-2 text-[15px] tracking-wide transition-colors',
                      current ? 'text-white' : 'text-white/85 hover:text-white',
                    )}
                  >
                    {link.label}
                    {current && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-white"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </NavItem>
                </li>
              )
            })}
          </ul>
          <div className="flex shrink-0 items-center gap-3">
            <div ref={actionsRef} className="flex items-center gap-3">
              <div role="group" aria-label="Language" className="flex items-center gap-1 rounded-full border border-white/25 p-1">
                {(['en', 'am', 'zh'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={locale === item}
                    onClick={() => setLocale(item)}
                    className={cn(
                      'rounded-full px-2 py-1 text-sm font-medium transition-colors',
                      locale === item ? 'bg-white text-ruxin' : 'text-white/85 hover:text-white',
                    )}
                  >
                    {item === 'en' ? 'EN' : item === 'am' ? 'አማ' : '中'}
                  </button>
                ))}
              </div>
              <Magnetic strength={0.25} className="hidden sm:inline-block">
                <NavItem
                  href="#contact"
                  isHome={isHome}
                  data-analytics-location="navbar"
                  className="group inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-cream pl-5 pr-4 text-[14px] font-medium text-ink transition-colors hover:bg-white"
                >
                  {copy.talk}
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                </NavItem>
              </Magnetic>
            </div>
            <button
              type="button"
              className={cn(
                'size-10 items-center justify-center rounded-full border border-white/30 text-white',
                compact ? 'flex' : 'hidden',
              )}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? copy.close : copy.openMenu}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </motion.div>

      <AnimatePresence>
        {open && compact && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 -z-10 flex flex-col justify-between overflow-y-auto bg-ruxin px-6 pb-10 pt-28 text-white"
          >
            <ul className="flex flex-col">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, ease: EASE, duration: 0.5 }}
                  className="border-b border-white/15"
                >
                  <NavItem
                    href={link.href}
                    isHome={isHome}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 font-heading text-3xl font-medium tracking-tight text-white"
                  >
                    {link.label}
                    <span className="font-mono text-xs text-white/85">{String(i + 1).padStart(2, '0')}</span>
                  </NavItem>
                </motion.li>
              ))}
            </ul>
            <NavItem
              href="#contact"
              isHome={isHome}
              data-analytics-location="mobile-menu"
              onClick={() => setOpen(false)}
              className="mt-8 flex h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-cream text-base font-medium text-ink"
            >
              {copy.talk} <ArrowRight className="size-4" aria-hidden="true" />
            </NavItem>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
