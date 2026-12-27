import { useEffect, useRef } from 'react'
import './_experience.scss'

// Centre timeline: one vertical neon line in the middle that fills as you scroll and lights
// each dot it reaches; jobs alternate left / right with the date on the other side.
// On phones the line moves to the start edge. To add a job, add an object to JOBS.

type Track = 'dev' | 'support'

interface Job {
  id: string
  track: Track
  period: string
  title: string
  org: string
  place?: string
  text: string
  tags?: string[]
  link?: { href: string; label: string }
}

const JOBS: Job[] = [
  {
    id: 'safad',
    track: 'dev',
    period: '2025 – présent',
    title: 'Développeur Full-Stack (SaaS)',
    org: 'Safad.ai',
    place: 'Strasbourg',
    text: "Je définis les besoins, développe avec l'aide d'outils d'IA, relis et teste le code, puis déploie en production.",
    tags: ['Angular', 'TypeScript', 'Node.js', 'MySQL', 'Docker', 'Linux', 'Cloudflare'],
  },
  {
    id: 'pharmacie',
    track: 'dev',
    period: '2026',
    title: 'E-commerce pharmacie',
    org: 'Projet personnel',
    text: 'Conçu et développé seul, du besoin à la mise en ligne.',
    tags: ['React', 'SCSS', 'Node.js', 'MySQL', 'Stripe'],
    link: { href: '#portfolio', label: 'Voir le projet' },
  },
  {
    id: 'aptees',
    track: 'support',
    period: '2023',
    title: 'Support IT & accompagnement',
    org: 'Institut Aptees',
    place: 'Strasbourg',
    text: 'Installation des postes, diagnostic N1 et prise en main des outils par les utilisateurs.',
  },
  {
    id: 'sellphone',
    track: 'support',
    period: '2009 – 2022',
    title: 'Technicien support N1/N2',
    org: 'Al Hamza / Sellphone',
    place: 'Istanbul',
    text: 'Diagnostic et réparation de PC et smartphones, réseaux locaux, sauvegardes, migrations Windows et Microsoft 365.',
  },
  {
    id: 'unhcr',
    track: 'support',
    period: '2007 – 2012',
    title: 'Bénévole, gestion de données',
    org: 'UNHCR',
    place: 'Syrie',
    text: 'Saisie et contrôle de données sensibles.',
  },
]

const TRACK_LABEL: Record<Track, string> = {
  dev: 'Développement',
  support: 'Support IT',
}

const reducedMotion = () =>
  typeof window === 'undefined' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  typeof IntersectionObserver === 'undefined'

/** one timeline entry; the parent lights it when the neon line reaches its dot */
function TimelineItem({ job }: Readonly<{ job: Job }>) {
  return (
    <li className={`xp_item is-${job.track}`}>
      <span className="xp_node" aria-hidden="true" />
      <p className="xp_period">{job.period}</p>
      <div className="xp_card">
        <p className="xp_track">{TRACK_LABEL[job.track]}</p>
        <h3 className="xp_job">{job.title}</h3>
        <p className="xp_org">
          {job.org}
          {job.place ? ` · ${job.place}` : ''}
        </p>
        <p className="xp_text">{job.text}</p>
        {job.tags && (
          <ul className="xp_tags" aria-label={`${job.org} : technologies`}>
            {job.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        {job.link && (
          <a className="xp_link" href={job.link.href}>
            {job.link.label} <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </li>
  )
}

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const items = Array.from(list.querySelectorAll<HTMLLIElement>('.xp_item'))
    const DOT = 12 // px from an item's top to its dot centre

    // CSSOM custom properties (allowed by the CSP, unlike style attributes)
    const update = () => {
      const last = items[items.length - 1]
      const end = last ? last.offsetTop + DOT : list.offsetHeight
      list.style.setProperty('--xp-end', `${end}px`)

      if (reducedMotion()) {
        list.style.setProperty('--xp-p', '1')
        items.forEach((li) => li.classList.add('is-lit'))
        return
      }
      // the neon tip follows a point 60% down the screen
      const tip = window.innerHeight * 0.6 - list.getBoundingClientRect().top
      const p = Math.min(1, Math.max(0, (tip - DOT) / Math.max(1, end - DOT)))
      list.style.setProperty('--xp-p', p.toFixed(4))
      items.forEach((li) => li.classList.toggle('is-lit', tip >= li.offsetTop + DOT))
    }

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="experience" className="xp" aria-labelledby="xp-title">
      <div className="xp_inner">
        <p className="xp_eyebrow">
          <span aria-hidden="true">{'//'}</span> 03 — Parcours
        </p>

        <h2 id="xp-title" className="xp_title">
          Parcours<span className="xp_dot">.</span>
        </h2>
        <p className="xp_lead">Du support IT au développement web.</p>

        <ol ref={listRef} className="xp_timeline">
          {JOBS.map((job) => (
            <TimelineItem key={job.id} job={job} />
          ))}
        </ol>
      </div>
    </section>
  )
}
