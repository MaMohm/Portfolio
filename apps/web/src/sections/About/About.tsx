import { useEffect, useRef, useState } from 'react'
import './_about.scss'

// "Le Manifeste": one big statement + 3 facts a recruiter checks first.
// The stack lives in Compétences and the jobs in Parcours, so they are not repeated here.

const reducedMotion = () =>
  typeof window === 'undefined' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  typeof IntersectionObserver === 'undefined'

/** true once the element has scrolled into view (immediately with reduced motion) */
function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(reducedMotion)

  useEffect(() => {
    if (inView || !ref.current) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [inView])

  return { ref, inView }
}

/** counts 0 → target once `start` is true */
function CountUp({ to, start }: Readonly<{ to: number; start: boolean }>) {
  const [n, setN] = useState(() => (reducedMotion() ? to : 0))

  useEffect(() => {
    if (!start || n === to) return
    const t0 = performance.now()
    const DURATION = 1100
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / DURATION)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3)))) // ease-out
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, to])

  return <span className="about_num">{n}</span>
}

export function About() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      className={`about${inView ? ' is-in' : ''}`}
      aria-labelledby="about-title"
    >
      <div className="about_inner">
        <p className="about_eyebrow">
          <span aria-hidden="true">{'//'}</span> 01 — À propos
        </p>

        <h2 id="about-title" className="about_title">
          Je développe des applications web{' '}
          <span className="about_type">Full-Stack.</span>
          <span className="about_caret" aria-hidden="true" />
        </h2>

        <p className="about_lead">
          Développeur Full-Stack spécialisé en React, TypeScript et Node.js. Je conçois et
          développe des applications web de bout en bout, du besoin initial au déploiement.
          J&apos;ai réalisé en autonomie un{' '}
          <a href="#portfolio">e-commerce pharmaceutique</a> et je développe actuellement une
          application SaaS. Fort de 13&nbsp;ans d&apos;expérience en support IT, j&apos;allie
          développement, autonomie et expertise technique.
        </p>

        <dl className="about_facts">
          <div className="about_fact">
            <dt>Spécialité</dt>
            <dd>
              <span className="about_value">Full-Stack</span>
              <span className="about_note">React · TypeScript · Node.js</span>
            </dd>
          </div>
          <div className="about_fact">
            <dt>Diplôme</dt>
            <dd>
              <span className="about_value">DWWM</span>
              <span className="about_note">M2i / CCI Campus Strasbourg</span>
            </dd>
          </div>
          <div className="about_fact">
            <dt>Support IT</dt>
            <dd>
              <span className="about_value">
                <CountUp to={13} start={inView} /> ans
              </span>
              <span className="about_note">N1/N2 · Migration Windows &amp; M365</span>
            </dd>
          </div>
          <div className="about_fact">
            <dt>Disponible</dt>
            <dd>
              <span className="about_value">67 / 68</span>
              <span className="about_note">Freelance · Remote · Sur site · CDI · CDD</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
