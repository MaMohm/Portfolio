import React, { useEffect, useRef, useState } from 'react'

export type RevealDirection = 'up' | 'left' | 'right'

interface RevealProps {
  children: React.ReactNode
  direction?: RevealDirection
  delayIndex?: number
  className?: string
  as?: 'div' | 'li'
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    typeof IntersectionObserver === 'undefined'
  )
}

export function Reveal({
  children,
  direction = 'up',
  delayIndex = 0,
  className = '',
  as = 'div',
}: RevealProps) {
  const [visible, setVisible] = useState<boolean>(prefersReducedMotion)
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null)

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -30px 0px',
      },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  const clampedDelay = Math.max(0, Math.min(7, delayIndex))
  const combinedClass = [
    'reveal',
    `reveal--${direction}`,
    clampedDelay > 0 ? `reveal--delay-${clampedDelay}` : '',
    visible ? 'is-visible' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (as === 'li') {
    return (
      <li ref={ref} className={combinedClass}>
        {children}
      </li>
    )
  }

  return (
    <div ref={ref} className={combinedClass}>
      {children}
    </div>
  )
}
