'use client'


import { createContext, Fragment, useCallback, useContext, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode, SVGProps } from 'react'
import { animate, AnimatePresence, domAnimation, LazyMotion, m, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import type { MotionStyle, Transition } from 'motion/react'
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from 'lucide-react'
import './elias-author-hero.css'

// Joins the truthy class names; the block's classes are passed through untouched
const cn = (...classes: Array< string | false | null | undefined >) => classes.filter(Boolean).join(' ')

/* ------------------------------ Props ------------------------------ */

export interface EliasNavItem {
  /** Visible label of the link */
  label: string
  /** Link target */
  href: string
  /** Marks the current page (renders aria-current="page" and the accent colour) */
  active?: boolean
}

export interface EliasCommitLog {
  eyebrow: string
  command: string
  stamp: string
  steps: string[]
  live: string
  messages: string[]
  counter: string
}

export interface EliasSocialLink {
  /** Visible label */
  label: string
  /** Link target, opens in a new tab */
  href: string
}

export interface EliasMotion {
  /** When each part starts revealing, in seconds after the splash opens */
  delays: { nav: number; first: number; last: number; portrait: number; work: number; pad: number; intro: number; socials: number }
  /** Gap between one letter of the name rising and the next, in seconds */
  letterStagger: number
  /** How far each layer drifts as the cursor crosses the hero, in px */
  depth: { portrait: number; first: number; last: number }
  commit: { perCharacter: number; pauseAfterPunctuation: number; beforeShip: number; press: number; deployHold: number }
  /** The ink spotlight: radius in px and the delay before it opens, in seconds */
  spotlight: { radius: number; readyAfter: number }
  cursor: { dot: number; ring: number }
}

export interface EliasSplash {
  /** When the outlines start tracing, in seconds */
  drawAt: number
  /** How long an outline takes to trace, in seconds */
  drawDuration: number
  /** When the light sweeps in to fill the letters, in seconds */
  floodAt: number
  /** How long the sweep takes, in seconds */
  floodDuration: number
  /** When the ink page opens onto the hero, in seconds */
  openAt: number
  /** How long the opening takes, in seconds */
  openDuration: number
  /** The longest the splash waits for the display font, in seconds */
  fontTimeout: number
}

type Overrides< T > = { [K in keyof T]?: T[K] extends object ? Partial< T[K] > : T[K] }

export interface EliasProps {
  /** Wordmark in the navbar and where it links. Default: empty */
  brand?: { name: string; href: string }
  /** Navbar links: the first group sits left of the wordmark, the second to its right. Default: none */
  navLinks?: { left: EliasNavItem[]; right: EliasNavItem[] }
  /** The navbar's call-to-action button. Default: not shown */
  navCta?: { label: string; href: string }
  /** The status note at the navbar's left edge (label and detail). Default: empty */
  navStatus?: { label: string; detail: string }
  /** The two giant name lines: the first in the accent colour, the second in ink. Default: empty */
  name?: { first: string; last: string }
  /** Roles, the hand-broken headline lines and the description under them. Default: empty */
  intro?: { roles: string[]; headline: string[]; description: string }
  /** The cut-out portrait (transparent, cropped at the waist); omit to render without one */
  portrait?: { src: string; alt: string; width: number; height: number }
  work?: { label: string; href: string }
  commitLog?: EliasCommitLog
  /** Social links at the bottom. Default: none */
  socialLinks?: EliasSocialLink[]
  /** Overrides for the motion dials (delays, depth, timings). Default: the original design values */
  motion?: Overrides< EliasMotion >
  /** Overrides for the opening splash timings. Default: the original design values */
  splash?: Partial< EliasSplash >
  /** Forces reduced motion on or off; by default the visitor's prefers-reduced-motion setting is used */
  reducedMotion?: boolean
  /** Extra classes for the outer wrapper */
  className?: string
  children?: ReactNode
}

/* ----------------------------- Defaults ----------------------------- */

// One long, soft ease-out shared by every reveal, so the pieces feel like one sequence
const EASE = [0.16, 1, 0.3, 1] as const

const DEFAULT_MOTION: EliasMotion = {
  delays: { nav: 0, first: 0.1, last: 0.25, portrait: 0.4, work: 0.6, pad: 0.7, intro: 0.8, socials: 1.15 },
  letterStagger: 0.055,
  depth: { portrait: 14, first: 6, last: 9 },
  commit: { perCharacter: 0.055, pauseAfterPunctuation: 0.36, beforeShip: 1.2, press: 0.8, deployHold: 4.6 },
  spotlight: { radius: 145, readyAfter: 2.1 },
  cursor: { dot: 10, ring: 44 }
}

const DEFAULT_SPLASH: EliasSplash = {
  drawAt: 0.1,
  drawDuration: 0.75,
  floodAt: 0.7,
  floodDuration: 0.65,
  openAt: 1.4,
  openDuration: 0.85,
  fontTimeout: 1.2
}

// When the cursor effects run: a mouse or trackpad, and the wide composition where the layers line up exactly
const MEDIA = {
  finePointer: '(hover: hover) and (pointer: fine)',
  composition: '(min-width: 1024px) and (min-aspect-ratio: 5/4)',
  reducedMotion: '(prefers-reduced-motion: reduce)'
}

interface EliasContextValue {
  BRAND: { name: string; href: string }
  NAV_LINKS: { left: EliasNavItem[]; right: EliasNavItem[] }
  NAV_CTA: { label: string; href: string } | undefined
  NAV_STATUS: { label: string; detail: string }
  NAME: { first: string; last: string }
  INTRO: { roles: string[]; headline: string[]; description: string }
  IMAGES: { portrait: { src: string; alt: string; width: number; height: number } | undefined }
  WORK: { label: string; href: string } | undefined
  COMMIT_LOG: EliasCommitLog
  SOCIAL_LINKS: EliasSocialLink[]
  MOTION: EliasMotion
  SPLASH: EliasSplash
  REDUCED: boolean | undefined
}

const EMPTY_COMMIT_LOG: EliasCommitLog = { eyebrow: '', command: '', stamp: '', steps: [], live: '', messages: [], counter: '' }

const EliasContext = createContext< EliasContextValue | null >(null)

const useElias = () => {
  const value = useContext(EliasContext)

  if (!value) throw new Error('Elias parts must render inside <Elias>')

  return value
}

// The visitor's reduced-motion setting, unless the reducedMotion prop forces it
const useReduce = () => {
  const { REDUCED } = useElias()
  const system = useReducedMotion()

  return REDUCED ?? system
}

/* ----------------------------- Parts ----------------------------- */


/**
 * Whether the hero's entrance may play. The splash holds it back and flips it the moment it opens onto the hero;
 * every entrance delay counts from that moment
 */
const IntroContext = createContext(true)

const useIntroStarted = () => useContext(IntroContext)

const OnScreenContext = createContext(true)

const useHeroOnScreen = () => useContext(OnScreenContext)


// Whether a media query matches, kept in sync as the window or device changes; false on the server
const useMediaQuery = (query: string) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)

      list.addEventListener('change', onChange)

      return () => list.removeEventListener('change', onChange)
    },
    [query]
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  )
}




/**
 * One reveal's timing: the shared ease from its delay, or instant when the visitor asks for reduced motion, so
 * the hero simply appears in its final state
 */
const reveal = (reduceMotion: boolean | null, delay: number, duration = 1): Transition => {
  return reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE }
}


/**
 * The ink filters, applied in CSS by id. ea-ink-duotone maps the portrait's brightness from ink through a warm
 * dark grey (so the coat keeps its texture) and the accent orange to the page colour. ea-ink-outline keeps
 * only a 2px band inside each letter's silhouette.
 */
const AuthorInkFilters = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg width='0' height='0' aria-hidden focusable='false' className='absolute' {...props}>
      <filter id='ea-ink-duotone' colorInterpolationFilters='sRGB'>
        <feColorMatrix
          type='matrix'
          values='0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0'
        />
        <feComponentTransfer>
          <feFuncR type='table' tableValues='0.090 0.25 1 0.965' />
          <feFuncG type='table' tableValues='0.078 0.215 0.282 0.957' />
          <feFuncB type='table' tableValues='0.071 0.195 0.161 0.941' />
        </feComponentTransfer>
      </filter>

      {/* Built from the silhouette, not a stroke, so overlapping shapes inside a letter never draw extra lines */}
      <filter id='ea-ink-outline'>
        <feMorphology in='SourceAlpha' operator='erode' radius='2' result='inside' />
        <feComposite in='SourceGraphic' in2='inside' operator='out' />
      </filter>
    </svg>
  )
}



type InkButtonProps = {
  label: string
  icon?: 'right' | 'up-right' | 'down'
  href?: string
  download?: boolean | string
  external?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
  className?: string
}

const InkButton = ({
  label,
  icon = 'right',
  href,
  download = false,
  external = false,
  type = 'button',
  disabled = false,
  onClick,
  className
}: InkButtonProps) => {
  const Arrow = icon === 'up-right' ? ArrowUpRightIcon : icon === 'down' ? ArrowDownIcon : ArrowRightIcon
  const classes = cn('ea-cta', icon === 'up-right' && 'ea-cta-diagonal', icon === 'down' && 'ea-cta-down', className)

  const content = (
    <>
      <span className='ea-cta-label'>{label}</span>
      <span aria-hidden className='ea-cta-mark'>
        <Arrow className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
        <Arrow className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
      </span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        download={download || undefined}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {content}
    </button>
  )
}








type MaskedWordProps = {
  text: string
  delay: number

  // Which edge of its mask each letter enters from
  from: 'below' | 'above'

  // Last letter first when reversed, so a line can be set from the right
  reverse?: boolean
}

/**
 * Splitting a word into letters drops the font's kerning between them, so each pair's kerning is measured once
 * the font has loaded and given back as a margin; the settled word then matches the unsplit one exactly
 */
const measureKerning = (element: HTMLElement, text: string) => {
  const context = document.createElement('canvas').getContext('2d')

  if (!context) return []

  const style = getComputedStyle(element)

  // Measured as drawn: an uppercased name kerns its capitals, not the lowercase letters in the config
  const shown = style.textTransform === 'uppercase' ? text.toUpperCase() : text

  context.font = `${style.fontWeight} 100px ${style.fontFamily}`

  const width = (value: string) => context.measureText(value).width

  return [...shown].map((letter, index) => {
    const next = shown[index + 1]

    return next ? (width(letter + next) - width(letter) - width(next)) / 100 : 0
  })
}

const MaskedWord = ({ text, delay, from, reverse = false }: MaskedWordProps) => {
  // Context
  const { MOTION } = useElias()

  // States
  const [kerning, setKerning] = useState< number[] >([])

  // Refs
  const wordRef = useRef< HTMLSpanElement >(null)

  // Hooks
  const reduceMotion = useReduce()
  const started = useIntroStarted()

  // Vars
  const letters = [...text]
  const offset = from === 'below' ? '105%' : '-105%'

  useEffect(() => {
    let active = true

    document.fonts.ready.then(() => {
      if (active && wordRef.current) setKerning(measureKerning(wordRef.current, text))
    })

    return () => {
      active = false
    }
  }, [text])

  return (
    <span ref={wordRef} aria-hidden className='inline-block whitespace-nowrap'>
      {letters.map((letter, index) => {
        const order = reverse ? letters.length - 1 - index : index

        return (
          <span
            key={`${letter}-${index}`}
            className='ea-letter-mask inline-block'
            style={kerning[index] ? { marginRight: `${kerning[index]}em` } : undefined}
          >
            <m.span
              className='inline-block'
              initial={{ transform: `translateY(${offset})` }}
              animate={started ? { transform: 'translateY(0%)' } : undefined}
              transition={reveal(reduceMotion, delay + order * MOTION.letterStagger, 1.05)}
            >
              {letter}
            </m.span>
          </span>
        )
      })}
    </span>
  )
}






type CursorMode = 'dot' | 'link'

// The ring trails the dot a little, so the pair reads as ink and the light it throws
const TRAIL_SPRING = { stiffness: 420, damping: 34, mass: 0.5 }

const modeFor = (target: EventTarget | null): CursorMode => {
  if (!(target instanceof Element)) return 'dot'
  if (target.closest('a, button')) return 'link'

  return 'dot'
}

const InkCursor = () => {
  // States
  const [mode, setMode] = useState< CursorMode >('dot')

  // Refs
  const rootRef = useRef< HTMLDivElement >(null)
  const modeRef = useRef< CursorMode >('dot')

  // Hooks
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const visible = useMotionValue(0)
  const trailX = useSpring(x, TRAIL_SPRING)
  const trailY = useSpring(y, TRAIL_SPRING)

  // Vars
  const { MOTION } = useElias()
  const { dot, ring } = MOTION.cursor

  useEffect(() => {
    const hero = rootRef.current?.parentElement

    if (!hero) return

    // Positioned within the hero, which is the cursor's containing block
    const handleMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect()
      const next = modeFor(event.target)

      x.set(event.clientX - rect.left)
      y.set(event.clientY - rect.top)
      visible.set(1)

      if (next !== modeRef.current) {
        modeRef.current = next
        setMode(next)
      }
    }

    const handleLeave = () => visible.set(0)

    hero.addEventListener('pointermove', handleMove, { passive: true })
    hero.addEventListener('pointerleave', handleLeave)

    return () => {
      hero.removeEventListener('pointermove', handleMove)
      hero.removeEventListener('pointerleave', handleLeave)
    }
  }, [x, y, visible])

  return (
    <div ref={rootRef} aria-hidden className='pointer-events-none absolute inset-0 z-[60] overflow-hidden'>
      <m.div className='absolute top-0 left-0' style={{ x: trailX, y: trailY, opacity: visible }}>
        <m.div
          className='border-ea-accent absolute rounded-full border-[1.5px]'
          style={{ width: ring, height: ring, left: -ring / 2, top: -ring / 2 }}
          initial={{ transform: 'scale(0.2)', opacity: 0 }}
          animate={mode === 'link' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0.2)', opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
      </m.div>

      <m.div className='absolute top-0 left-0' style={{ x, y, opacity: visible }}>
        <m.div
          className='bg-ea-accent ring-ea-page absolute rounded-full ring-2'
          style={{ width: dot, height: dot, left: -dot / 2, top: -dot / 2 }}
          animate={{ transform: mode === 'dot' ? 'scale(1)' : 'scale(0.5)' }}
          transition={{ duration: 0.3, ease: EASE }}
        />
      </m.div>
    </div>
  )
}






// A slow-in, slow-out curve for the moves that travel across the screen: the light's sweep and the opening
const SWEEP_EASE = [0.76, 0, 0.24, 1] as const

// The light's radius at the start and end of its flood, drawn as a scale of the start circle so it runs on transforms
const FLOOD = { fromRadius: 70, toRadius: 760 }

type InkSplashProps = { onOpen: () => void }

/**
 * The opening scene on a page of ink. The name is drawn in outline as if on a proof, a circle of light
 * sweeps in and floods the letters solid, then the light opens from the centre into a hole onto the hero.
 */
const InkSplash = ({ onOpen }: InkSplashProps) => {
  // Context
  const { INTRO, NAME, SPLASH } = useElias()

  // States
  const [tracing, setTracing] = useState(false)
  const [done, setDone] = useState(false)

  // Refs
  const openedRef = useRef(false)

  // Hooks
  const clipId = useId()
  const hole = useMotionValue(0)
  const holeEdge = useTransform(hole, value => value - 1)
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`

  const wipeId = useId()

  const open = useCallback(() => {
    if (openedRef.current) return

    openedRef.current = true
    onOpen()

    // Grows until the hole passes the screen's corners
    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24

    animate(hole, radius, { duration: SPLASH.openDuration, ease: SWEEP_EASE }).then(() => setDone(true))
  }, [hole, onOpen])

  // Waits for the display font so the outlines trace the real letters, but never longer than fontTimeout
  useEffect(() => {
    let active = true
    const timeout = new Promise(resolve => window.setTimeout(resolve, SPLASH.fontTimeout * 1000))

    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true)
    })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!tracing) return

    const timer = window.setTimeout(open, SPLASH.openAt * 1000)

    return () => window.clearTimeout(timer)
  }, [tracing, open])

  // Holds the page still while the splash covers it, and lets any key skip straight to the opening
  useEffect(() => {
    if (done) return

    const root = document.documentElement
    const previous = root.style.overflow

    root.style.overflow = 'hidden'
    window.addEventListener('keydown', open)

    return () => {
      root.style.overflow = previous
      window.removeEventListener('keydown', open)
    }
  }, [done, open])

  if (done) return null

  return (
    <m.div
      aria-hidden
      className='ea-splash bg-ea-ink fixed top-0 left-0 z-50 flex h-svh w-full flex-col'
      style={{ maskImage, WebkitMaskImage: maskImage }}
      onPointerDown={open}
    >
      <div className='ea-wrap flex h-19 shrink-0 items-center'>
        <m.p
          className='text-ea-page/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase'
          initial={{ opacity: 0 }}
          animate={tracing ? { opacity: 1 } : undefined}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {INTRO.roles.map((role, index) => (
            <Fragment key={role}>
              {index > 0 && <span className='text-ea-accent'>/</span>}
              <span>{role}</span>
            </Fragment>
          ))}
        </m.p>
      </div>

      {/* Centred in the whole screen, not under the label row, so the name sits at the true middle */}
      <div className='pointer-events-none absolute inset-0 flex items-center justify-center'>
        <svg viewBox='0 23 1000 314' className='ea-splash-name font-ea-display font-black'>
          <defs>
            <clipPath id={wipeId}>
              <m.rect
                x={0}
                y={0}
                width={1000}
                height={440}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={tracing ? { scaleX: 1 } : undefined}
                transition={{ delay: SPLASH.drawAt, duration: SPLASH.drawDuration, ease: EASE }}
              />
            </clipPath>
            <clipPath id={clipId}>
              <m.circle
                cx={0}
                cy={180}
                r={FLOOD.fromRadius}
                initial={{ x: -260, scale: 1 }}
                animate={tracing ? { x: 500, scale: FLOOD.toRadius / FLOOD.fromRadius } : undefined}
                transition={{ delay: SPLASH.floodAt, duration: SPLASH.floodDuration, ease: SWEEP_EASE }}
              />
            </clipPath>
          </defs>

          <g clipPath={`url(#${wipeId})`} filter='url(#ea-ink-outline)' textAnchor='middle'>
            <text x={500} y={131} fontSize={130} letterSpacing='0.02em' fill='var(--color-ea-accent)'>
              {NAME.first.toUpperCase()}
            </text>
            <text x={500} y={324} fontSize={228} letterSpacing='0.02em' fill='var(--color-ea-page)'>
              {NAME.last.toUpperCase()}
            </text>
          </g>

          <g clipPath={`url(#${clipId})`} textAnchor='middle'>
            <text x={500} y={131} fontSize={130} letterSpacing='0.02em' fill='var(--color-ea-accent)'>
              {NAME.first.toUpperCase()}
            </text>
            <text x={500} y={324} fontSize={228} letterSpacing='0.02em' fill='var(--color-ea-page)'>
              {NAME.last.toUpperCase()}
            </text>
          </g>
        </svg>
      </div>
    </m.div>
  )
}







type NavLinkProps = { label: string; href: string; active?: boolean; step: number }

// The wordmark arrives first; each link follows by its distance from it, so the bar opens outward from the centre
const NavLink = ({ label, href, active = false, step }: NavLinkProps) => {
  // Hooks
  const { MOTION } = useElias()
  const reduceMotion = useReduce()
  const started = useIntroStarted()

  return (
    <m.li
      initial={{ opacity: 0, transform: 'translateY(8px)' }}
      animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
      transition={reveal(reduceMotion, MOTION.delays.nav + 0.15 + step * 0.08, 0.8)}
    >
      <a
        href={href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium uppercase',
          active ? 'text-ea-accent' : 'text-ea-ink'
        )}
      >
        {/* The label rolls up on hover to reveal a fresh copy of itself from below */}
        <span className='ea-roll'>
          <span>{label}</span>
          <span aria-hidden>{label}</span>
        </span>
      </a>
    </m.li>
  )
}

const HeroNavbar = () => {
  // Hooks
  const { BRAND, MOTION, NAV_CTA, NAV_LINKS, NAV_STATUS } = useElias()
  const reduceMotion = useReduce()
  const started = useIntroStarted()

  // Vars
  const { left, right } = NAV_LINKS

  return (
    <header className='ea-wrap'>
      <nav aria-label='Main' className='ea-nav'>
        <a
          href={BRAND.href}
          className='ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.045em] uppercase'
        >
          <m.span
            className='block'
            initial={{ transform: 'translateY(105%)' }}
            animate={started ? { transform: 'translateY(0%)' } : undefined}
            transition={reveal(reduceMotion, MOTION.delays.nav, 0.9)}
          >
            {BRAND.name}
          </m.span>
        </a>

        <m.p
          className='ea-nav-status'
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : undefined}
          transition={reveal(reduceMotion, MOTION.delays.nav + 0.5, 0.8)}
        >
          <span aria-hidden className='ea-nav-status-dot' />
          {NAV_STATUS.label}
          {NAV_STATUS.detail && (
            <>
              <span aria-hidden className='text-ea-accent'>
                ·
              </span>
              <span className='text-ea-ink'>{NAV_STATUS.detail}</span>
            </>
          )}
        </m.p>

        <ul className='ea-nav-left'>
          {left.map((link, index) => (
            <NavLink key={link.label} {...link} step={left.length - 1 - index} />
          ))}
        </ul>

        <ul className='ea-nav-right'>
          {right.map((link, index) => (
            <NavLink key={link.label} {...link} step={index} />
          ))}
        </ul>

        <m.div
          className='ea-nav-cta'
          initial={{ opacity: 0, transform: 'translateY(8px)' }}
          animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
          transition={reveal(reduceMotion, MOTION.delays.nav + 0.15 + right.length * 0.08, 0.8)}
        >
          {NAV_CTA && <InkButton label={NAV_CTA.label} href={NAV_CTA.href} icon='up-right' />}
        </m.div>
      </nav>
    </header>
  )
}








/**
 * Each line is wiped in from the top as it settles, like a line being written onto the page. The wipe ends
 * past the line's edges so descenders and tracking are never cut once it has finished
 */
const WRITTEN = {
  hidden: { opacity: 0, transform: 'translateY(0.45em)', clipPath: 'inset(0% 0% 100% 0%)' },
  shown: { opacity: 1, transform: 'translateY(0em)', clipPath: 'inset(-20% -5% -35% -5%)' }
}

const AuthorIntro = () => {
  // Hooks
  const { INTRO, MOTION } = useElias()
  const reduceMotion = useReduce()
  const started = useIntroStarted()

  // Vars
  const start = MOTION.delays.intro

  return (
    <div className='ea-intro'>
      <m.p
        className='ea-intro-roles text-ea-ink font-medium uppercase'
        initial={WRITTEN.hidden}
        animate={started ? WRITTEN.shown : undefined}
        transition={reveal(reduceMotion, start, 0.9)}
      >
        {INTRO.roles.map((role, index) => (
          <span key={role} className='ea-intro-role'>
            {index > 0 && (
              <span aria-hidden className='text-ea-accent'>
                /
              </span>
            )}
            <span>{role}</span>
          </span>
        ))}
      </m.p>

      <p className='ea-intro-headline text-ea-ink font-medium'>
        {INTRO.headline.map((line, index) => (
          <m.span
            key={line}
            className='block'
            initial={WRITTEN.hidden}
            animate={started ? WRITTEN.shown : undefined}
            transition={reveal(reduceMotion, start + 0.1 + index * 0.09, 1)}
          >
            {line}
          </m.span>
        ))}
      </p>

      {/* The rule is drawn left to right with a pen-stroke ease once the heading has landed */}
      <m.hr
        className='ea-intro-rule bg-ea-accent origin-left border-0'
        initial={{ transform: 'scaleX(0)' }}
        animate={started ? { transform: 'scaleX(1)' } : undefined}
        transition={reveal(reduceMotion, start + 0.45, 0.9)}
      />

      <m.p
        className='ea-intro-description text-ea-muted font-light'
        initial={{ opacity: 0, transform: 'translateY(10px)' }}
        animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
        transition={reveal(reduceMotion, start + 0.55, 0.9)}
      >
        {INTRO.description}
      </m.p>
    </div>
  )
}








const SocialLinks = () => {
  // Hooks
  const { MOTION, SOCIAL_LINKS } = useElias()
  const reduceMotion = useReduce()
  const started = useIntroStarted()

  // Vars
  const enter = (step: number) => reveal(reduceMotion, MOTION.delays.socials + step * 0.07, 0.8)

  return (
    <ul
      aria-label='Social links'
      className='ea-socials text-ea-ink flex items-center gap-2.5 text-[14px] lg:gap-2 lg:text-[13px]'
    >
      {SOCIAL_LINKS.map((link, index) => (
        <Fragment key={link.label}>
          {index > 0 && (
            <m.li
              aria-hidden
              className='text-ea-accent'
              initial={{ opacity: 0 }}
              animate={started ? { opacity: 1 } : undefined}
              transition={enter(index * 2 - 1)}
            >
              /
            </m.li>
          )}
          <m.li
            initial={{ opacity: 0, transform: 'translateY(8px)' }}
            animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
            transition={enter(index * 2)}
          >
            <a href={link.href} target='_blank' rel='noreferrer' className='ea-link inline-flex min-h-10 items-center'>
              {link.label}
            </a>
          </m.li>
        </Fragment>
      ))}
    </ul>
  )
}








type Stage = 'typing' | 'pressing' | 'deploying'

const todayLabel = () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

const pad = (value: number) => String(value).padStart(2, '0')

const shortHash = (text: string) => {
  let hash = 2166136261

  for (const character of text) {
    hash ^= character.charCodeAt(0)
    hash = Math.imul(hash, 16777619)
  }

  return (hash >>> 0).toString(16).padStart(8, '0').slice(0, 7)
}

const STEP_GAP = 0.6

type PipelineProps = { message: string; date: string }

const Pipeline = ({ message, date }: PipelineProps) => {
  const { COMMIT_LOG } = useElias()
  const reduceMotion = useReduce()

  const timing = (delay: number, duration = 0.45) => (reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE })
  const liveAt = 0.35 + COMMIT_LOG.steps.length * STEP_GAP

  return (
    <span aria-hidden className='ea-pipeline'>
      <span className='ea-pipeline-commit'>
        <span className='text-ea-accent-text'>{shortHash(message)}</span>
        <span className='ea-pipeline-message'>{message}</span>
      </span>

      <span className='ea-pipeline-steps'>
        {COMMIT_LOG.steps.map((step, position) => {
          const doneAt = 0.35 + (position + 1) * STEP_GAP

          return (
            <Fragment key={step}>
              {position > 0 && (
                <span className='ea-pipeline-rail'>
                  <m.span
                    className='ea-pipeline-rail-fill'
                    initial={{ transform: 'scaleX(0)' }}
                    animate={{ transform: 'scaleX(1)' }}
                    transition={timing(doneAt - STEP_GAP, STEP_GAP)}
                  />
                </span>
              )}
              <span className='ea-pipeline-step'>
                <span className='ea-pipeline-node'>
                  <m.span
                    className='ea-pipeline-check'
                    initial={{ transform: 'scale(0)' }}
                    animate={{ transform: 'scale(1)' }}
                    transition={timing(doneAt, 0.4)}
                  >
                    <CheckIcon strokeWidth={3} />
                  </m.span>
                </span>
                <span className='ea-pipeline-label'>{step}</span>
              </span>
            </Fragment>
          )
        })}
      </span>

      <m.span
        className='ea-pipeline-live'
        initial={{ transform: 'scale(1.7) rotate(-18deg)', opacity: 0 }}
        animate={{ transform: 'scale(1) rotate(-4deg)', opacity: 1 }}
        transition={timing(liveAt, 0.55)}
      >
        <span className='ea-pipeline-live-dot' />
        {`${COMMIT_LOG.live} · ${date}`}
      </m.span>
    </span>
  )
}

const CommitLog = () => {
  const { COMMIT_LOG, MOTION, REDUCED } = useElias()

  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState(0)
  const [stage, setStage] = useState< Stage >('typing')

  const waitedRef = useRef({ step: '', ms: 0 })

  const mediaReduced = useMediaQuery(MEDIA.reducedMotion)
  const reduceMotion = REDUCED ?? mediaReduced
  const started = useIntroStarted()
  const onScreen = useHeroOnScreen()

  const timing = MOTION.commit
  const total = COMMIT_LOG.messages.length
  const message = COMMIT_LOG.messages[index]
  const line = `${COMMIT_LOG.command} "${message}"`
  const shown = reduceMotion ? line : line.slice(0, typed)
  const finished = shown.length === line.length
  const swap = reduceMotion ? { duration: 0 } : { duration: 0.75, ease: EASE }

  useEffect(() => {
    if (!started || reduceMotion || !onScreen) return

    let delay: number
    let step: () => void

    if (stage === 'typing' && typed < line.length) {
      const previous = line[typed - 1] ?? ''

      delay = timing.perCharacter + (/[,.]/.test(previous) ? timing.pauseAfterPunctuation : 0)
      step = () => setTyped(count => count + 1)
    } else if (stage === 'typing') {
      delay = timing.beforeShip
      step = () => setStage('pressing')
    } else if (stage === 'pressing') {
      delay = timing.press
      step = () => setStage('deploying')
    } else {
      delay = timing.deployHold

      step = () => {
        setIndex(current => (current + 1) % total)
        setTyped(0)
        setStage('typing')
      }
    }

    const key = `${index}:${stage}:${typed}`
    const waited = waitedRef.current.step === key ? waitedRef.current.ms : 0
    const begun = performance.now() - waited
    const timer = window.setTimeout(step, Math.max(0, delay * 1000 - waited))

    return () => {
      waitedRef.current = { step: key, ms: performance.now() - begun }
      window.clearTimeout(timer)
    }
  }, [started, reduceMotion, onScreen, index, stage, typed, line, timing, total])

  return (
    <m.section
      aria-label={COMMIT_LOG.eyebrow}
      className='ea-pad'
      initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
      animate={started ? { clipPath: 'inset(-10% -10% 0% -10%)' } : undefined}
      transition={reveal(reduceMotion, MOTION.delays.pad, 1.15)}
    >
      <ul className='sr-only'>
        {COMMIT_LOG.messages.map(item => (
          <li key={item}>{`${COMMIT_LOG.command} "${item}"`}</li>
        ))}
      </ul>

      <div aria-hidden className='ea-pad-inner'>
        <AnimatePresence mode='wait' initial={false}>
          {stage !== 'deploying' ? (
            <m.div
              key={`sheet-${index}`}
              className='ea-commit-sheet'
              initial={{ opacity: 0, transform: 'translateY(28px) rotate(-1.4deg)' }}
              animate={{ opacity: 1, transform: 'translateY(0px) rotate(-1.4deg)' }}
              exit={{ opacity: 0, transform: 'translateY(40px) scale(0.94) rotate(-1.4deg)' }}
              transition={swap}
            >
              <p className='ea-commit-bar'>
                <span />
                <span />
                <span />
                <span className='ea-commit-eyebrow'>{COMMIT_LOG.eyebrow}</span>
              </p>
              <span className={cn('ea-commit-stamp', finished && 'is-ready', stage === 'pressing' && 'is-pressed')}>
                {COMMIT_LOG.stamp}
              </span>
              <p className='ea-commit-line'>
                <span className='ea-commit-prompt'>$</span>
                <span>
                  {shown}
                  {stage === 'typing' && !reduceMotion && <span className='ea-commit-caret' />}
                </span>
              </p>
              <p className='ea-commit-meta'>
                {COMMIT_LOG.counter} {pad(index + 1)} / {pad(total)}
              </p>
            </m.div>
          ) : (
            <m.div
              key={`deploy-${index}`}
              className='ea-commit-sheet ea-commit-deploy'
              initial={{ opacity: 0, transform: 'translateY(16px) rotate(-1.4deg)' }}
              animate={{ opacity: 1, transform: 'translateY(0px) rotate(-1.4deg)' }}
              exit={{ opacity: 0, x: '70%', rotate: 8 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: [0.6, 0, 0.35, 1] }}
            >
              <p className='ea-commit-bar'>
                <span />
                <span />
                <span />
                <span className='ea-commit-eyebrow'>{COMMIT_LOG.eyebrow}</span>
              </p>
              <Pipeline message={message} date={todayLabel()} />
              <p className='ea-commit-meta'>
                {COMMIT_LOG.counter} {pad(index + 1)} / {pad(total)}
              </p>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.section>
  )
}

// Slow and heavy, so the layers ease after the cursor instead of tracking it
const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 }

// Quick but soft, so the spotlight glides with the cursor rather than snapping to it
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 }

const SelectedWork = () => {
  const { MOTION, WORK } = useElias()
  const reduceMotion = useReduce()
  const started = useIntroStarted()

  if (!WORK) return null

  return (
    <m.div
      className='ea-work'
      initial={{ opacity: 0, transform: 'translateY(-10px)' }}
      animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
      transition={reveal(reduceMotion, MOTION.delays.work, 0.9)}
    >
      <InkButton label={WORK.label} href={WORK.href} icon='down' />
    </m.div>
  )
}

const HeroSection = () => {
  // Context
  const { COMMIT_LOG, IMAGES, MOTION, NAME, REDUCED } = useElias()

  // States
  const [opened, setOpened] = useState(false)
  const [spotReady, setSpotReady] = useState(false)
  const [onScreen, setOnScreen] = useState(true)

  // Refs
  const sectionRef = useRef< HTMLElement >(null)
  const canvasRef = useRef< HTMLDivElement >(null)
  const spotOpenRef = useRef(false)

  // Hooks
  const reduceMotion = useReduce()
  const finePointer = useMediaQuery(MEDIA.finePointer)
  const composition = useMediaQuery(MEDIA.composition)
  const mediaReduced = useMediaQuery(MEDIA.reducedMotion)
  const prefersReduced = REDUCED ?? mediaReduced
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const depthX = useSpring(pointerX, DEPTH_SPRING)
  const depthY = useSpring(pointerY, DEPTH_SPRING)
  const firstX = useTransform(depthX, value => value * -MOTION.depth.first)
  const firstY = useTransform(depthY, value => value * -MOTION.depth.first * 0.4)
  const lastX = useTransform(depthX, value => value * -MOTION.depth.last)
  const lastY = useTransform(depthY, value => value * -MOTION.depth.last * 0.3)

  // The portrait moves sideways only, so its cut-off bottom edge never lifts off the hero's bottom edge
  const portraitX = useTransform(depthX, value => value * MOTION.depth.portrait)

  // The spotlight's centre and radius, in px within the composition, handed to the CSS masks as variables
  const spotX = useMotionValue(0)
  const spotY = useMotionValue(0)
  const spotRadius = useMotionValue(0)
  const spotCentreX = useSpring(spotX, SPOT_SPRING)
  const spotCentreY = useSpring(spotY, SPOT_SPRING)
  const spotXVar = useMotionTemplate`${spotCentreX}px`
  const spotYVar = useMotionTemplate`${spotCentreY}px`
  const spotRadiusVar = useMotionTemplate`${spotRadius}px`

  // Vars
  const { delays, spotlight } = MOTION
  const depthActive = finePointer && !reduceMotion
  const spotActive = depthActive && composition && spotReady

  // The entrance waits for the splash to open, or plays at once when the visitor asks for reduced motion
  const started = opened || prefersReduced

  // The custom cursor replaces the system one only with a mouse, and never under reduced motion
  const cursorActive = finePointer && !prefersReduced

  // CSS variables the layer masks read; Motion writes them without re-rendering, though its types omit them
  const spotStyle = { '--ea-spot-x': spotXVar, '--ea-spot-y': spotYVar, '--ea-spot-r': spotRadiusVar } as MotionStyle

  useEffect(() => {
    if (!started) return

    const timer = window.setTimeout(() => setSpotReady(true), spotlight.readyAfter * 1000)

    return () => window.clearTimeout(timer)
  }, [started, spotlight.readyAfter])

  // Tracks whether any of the hero is on screen while the tab is visible
  useEffect(() => {
    const section = sectionRef.current

    if (!section) return

    let visible = true

    const update = () => setOnScreen(visible && !document.hidden)

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })

    observer.observe(section)
    document.addEventListener('visibilitychange', update)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const handleSplashOpen = useCallback(() => setOpened(true), [])

  const handlePointerMove = (event: ReactPointerEvent< HTMLElement >) => {
    if (!depthActive) return

    pointerX.set((event.clientX / window.innerWidth) * 2 - 1)
    pointerY.set((event.clientY / window.innerHeight) * 2 - 1)

    if (!spotActive || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    if (!spotOpenRef.current) {
      spotOpenRef.current = true

      // Fully closed, it is placed under the cursor first so it opens there instead of gliding over
      if (spotRadius.get() < 1) {
        spotCentreX.jump(x)
        spotCentreY.jump(y)
      }

      animate(spotRadius, spotlight.radius, { duration: 0.6, ease: EASE })
    }

    spotX.set(x)
    spotY.set(y)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
    spotOpenRef.current = false
    animate(spotRadius, 0, { duration: 0.45, ease: EASE })
  }

  return (
    <section
      ref={sectionRef}
      id='top'
      aria-label={`${NAME.first} ${NAME.last}`}
      className={cn('ea-hero bg-ea-page text-ea-ink font-ea-sans relative', cursorActive && 'ea-has-cursor')}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <AuthorInkFilters />
      {cursorActive && <InkCursor />}
      {!prefersReduced && <InkSplash onOpen={handleSplashOpen} />}

      <IntroContext.Provider value={started}>
        <HeroNavbar />

        <div className='ea-wrap ea-stage'>
          <m.div ref={canvasRef} className='ea-canvas' style={spotStyle}>
            <div className={cn('ea-figure', !IMAGES.portrait && 'is-empty')}>
              <div className='ea-layer ea-layer-name ea-layer-base'>
                <h1 className='ea-name font-ea-display font-black uppercase'>
                  <span className='sr-only'>{`${NAME.first} ${NAME.last}`}</span>

                  {/* ELIAS is set letter by letter from below; MONROE drops in from above, right to left */}
                  <m.span className='ea-name-first text-ea-accent' style={{ x: firstX, y: firstY }}>
                    <MaskedWord text={NAME.first} delay={delays.first} from='below' />
                  </m.span>
                  <m.span className='ea-name-last text-ea-ink' style={{ x: lastX, y: lastY }}>
                    <MaskedWord text={NAME.last} delay={delays.last} from='above' reverse />
                  </m.span>
                </h1>
              </div>

              {spotActive && (
                <div aria-hidden className='ea-layer ea-layer-name ea-layer-ink'>
                  <div className='ea-name font-ea-display font-black uppercase'>
                    <m.span className='ea-name-first ea-ink-first' style={{ x: firstX, y: firstY }}>
                      {NAME.first}
                    </m.span>
                    <m.span className='ea-name-last ea-ink-last' style={{ x: lastX, y: lastY }}>
                      {NAME.last}
                    </m.span>
                  </div>
                </div>
              )}

              <div className='ea-layer ea-layer-portrait ea-layer-base'>
                {/**
                 * Revealed from its bottom edge upward while settling from a slight scale anchored there. It stays fully
                 * opaque throughout, so the name never shows through it while it arrives
                 */}
                {IMAGES.portrait && (
                <m.img
                  src={IMAGES.portrait.src}
                  alt={IMAGES.portrait.alt}
                  width={IMAGES.portrait.width}
                  height={IMAGES.portrait.height}
                  fetchPriority='high'
                  decoding='async'
                  className='ea-portrait origin-bottom'
                  style={{ x: portraitX }}
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
                  animate={started ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : undefined}
                  transition={reveal(reduceMotion, delays.portrait, 1.3)}
                />
                )}
              </div>

              {spotActive && IMAGES.portrait && (
                <div aria-hidden className='ea-layer ea-layer-portrait ea-layer-ink'>
                  <m.img
                    src={IMAGES.portrait.src}
                    alt=''
                    width={IMAGES.portrait.width}
                    height={IMAGES.portrait.height}
                    decoding='async'
                    className='ea-portrait ea-ink-portrait'
                    style={{ x: portraitX }}
                  />
                </div>
              )}
            </div>

            <AuthorIntro />
            <SelectedWork />
            <OnScreenContext.Provider value={onScreen}>
              {COMMIT_LOG.messages.length > 0 && <CommitLog />}
            </OnScreenContext.Provider>
            <SocialLinks />
          </m.div>
        </div>
      </IntroContext.Provider>
    </section>
  )
}


/* ----------------------------- Root ----------------------------- */

// Fills its container even inside a centring flex/grid host (the hero is a size container, so it has no intrinsic width)
const FILL = { width: '100%' } as const

const Elias = ({
  brand = { name: '', href: '#' },
  navLinks = { left: [], right: [] },
  navCta,
  navStatus = { label: '', detail: '' },
  name = { first: '', last: '' },
  intro = { roles: [], headline: [], description: '' },
  portrait,
  work,
  commitLog,
  socialLinks = [],
  motion,
  splash,
  reducedMotion,
  className,
  children
}: EliasProps) => {
  const value: EliasContextValue = {
    BRAND: brand,
    NAV_LINKS: navLinks,
    NAV_CTA: navCta,
    NAV_STATUS: navStatus,
    NAME: name,
    INTRO: intro,
    IMAGES: { portrait },
    WORK: work,
    COMMIT_LOG: commitLog ?? EMPTY_COMMIT_LOG,
    SOCIAL_LINKS: socialLinks,
    MOTION: {
      ...DEFAULT_MOTION,
      ...motion,
      delays: { ...DEFAULT_MOTION.delays, ...motion?.delays },
      depth: { ...DEFAULT_MOTION.depth, ...motion?.depth },
      commit: { ...DEFAULT_MOTION.commit, ...motion?.commit },
      spotlight: { ...DEFAULT_MOTION.spotlight, ...motion?.spotlight },
      cursor: { ...DEFAULT_MOTION.cursor, ...motion?.cursor }
    },
    SPLASH: { ...DEFAULT_SPLASH, ...splash },
    REDUCED: reducedMotion
  }

  return (
    <EliasContext.Provider value={value}>
      <LazyMotion features={domAnimation}>
        <main data-slot='elias' className={cn('bg-ea-page', className)} style={FILL}>
          <HeroSection />
          {children}
        </main>
      </LazyMotion>
    </EliasContext.Provider>
  )
}

export { Elias, InkButton }
export default Elias
