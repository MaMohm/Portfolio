import { useEffect, useState, type ReactNode } from 'react'
import { Mail } from 'lucide-react'
import { PROFILE } from '@data/portfolio'

// Each word is erased letter by letter (like a terminal), then its neon icon appears.
// On a timer the words are typed back and erased again, one link after the other.
// Hovering a link shows its word. How to add a link: doc/hero-socials.md

// ---- timing (milliseconds) ----
const START_MS = 2000 // first erase, after the hero entrance animation
const STAGGER_MS = 450 // gap between one link and the next
const CHAR_MS = 55 // one letter erased or typed
const ICON_HOLD_MS = 6000 // how long the icons stay before the words come back
const WORD_HOLD_MS = 1200 // how long a word stays before it is erased again

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
)

type Item = { label: string; href: string; icon: ReactNode; external?: boolean }

// ---- the links: add a line here and it appears on the same row ----
const ITEMS: Item[] = [
  { label: 'LinkedIn', href: PROFILE.linkedinUrl, icon: <LinkedInIcon />, external: true },
  { label: 'GitHub', href: PROFILE.githubUrl, icon: <GitHubIcon />, external: true },
  { label: 'Contact', href: '#contact', icon: <Mail size={20} aria-hidden="true" /> },
]

// longest word sets the cycle length for every link, so they never drift apart
const MAX_LEN = Math.max(...ITEMS.map((i) => i.label.length))

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function DissolveLink({ item, index }: { item: Item; index: number }) {
  const { label } = item
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? 0 : label.length))
  const [hover, setHover] = useState(false)
  const done = shown === 0

  useEffect(() => {
    if (prefersReducedMotion()) return // icons only, no movement
    const n = label.length
    const timers: number[] = []
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms))

    // one cycle: erase -> icon -> type back -> word -> (next cycle)
    const cycle = (t0: number) => {
      for (let k = 1; k <= n; k++) at(t0 + k * CHAR_MS, () => setShown(n - k))
      const typeAt = t0 + MAX_LEN * CHAR_MS + ICON_HOLD_MS
      for (let k = 1; k <= n; k++) at(typeAt + k * CHAR_MS, () => setShown(k))
      // every link uses the same cycle length, so the one-by-one order is kept
      const next = typeAt + MAX_LEN * CHAR_MS + WORD_HOLD_MS
      at(next, () => {
        timers.length = 0
        cycle(0)
      })
    }
    cycle(START_MS + index * STAGGER_MS)
    return () => timers.forEach(clearTimeout)
  }, [label, index])

  const showWord = !done || hover
  const text = hover ? label : label.slice(0, shown)

  return (
    <a
      className={`hero_social${done && !hover ? ' is-icon' : ''}`}
      href={item.href}
      aria-label={label}
      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      {/* invisible copy keeps the width fixed, so nothing around moves */}
      <span className="hero_social-ghost" aria-hidden="true">
        {label}_
      </span>
      {showWord && (
        <span className="hero_social-text" aria-hidden="true">
          {text}
          {!hover && <span className="hero_social-caret">_</span>}
        </span>
      )}
      <span className="hero_social-icon">{item.icon}</span>
    </a>
  )
}

export function HeroSocials() {
  return (
    <ul className="hero_socials">
      {ITEMS.map((item, i) => (
        <li key={item.label}>
          <DissolveLink item={item} index={i} />
        </li>
      ))}
    </ul>
  )
}
