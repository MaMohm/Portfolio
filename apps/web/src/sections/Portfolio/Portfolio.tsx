import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Monitor, Smartphone, X } from 'lucide-react'
import { type CertificateRecord, type ProjectRecord } from '@data/portfolio'
import { useDialogFocus } from '@hooks/useDialogFocus'
import { asset } from '@utils/asset'
import { SkeletonCard } from '@components/Skeleton/Skeleton'
import './_portfolio.scss'

// Projects are shown as case studies inside the site, so a recruiter never has to leave it:
// a browser frame with the real page (desktop / phone), what I did, the stack and a link.
// Case-study text lives here, keyed by the project slug; screenshots are in
// public/images/projects/<name>-desktop.webp and <name>-mobile.webp.

interface CaseStudy {
  title: string
  meta: string // period · context
  badge?: string
  pitch: string // one line
  did: string[] // what I did, one line each
  stack: string[]
  host: string // shown in the fake address bar
  shots: { desktop: string; mobile: string }
  note?: string
}

const CASE_STUDIES: Record<string, CaseStudy> = {
  'pharmacie-ibn-qutaiba': {
    title: 'E-commerce pharmacie',
    meta: '2026 · Projet personnel',
    badge: 'Réalisé seul',
    pitch:
      'Boutique en ligne de démonstration pour une pharmacie : catalogue, ordonnances et paiement.',
    did: [
      'Catalogue pharmacie et parapharmacie, recherche de produits',
      'Panier, livraison à domicile ou retrait en officine',
      "Dépôt d'ordonnance en ligne",
      'Paiement en ligne avec Stripe',
      'Rôles et espaces pharmacie / parapharmacie',
      'Mise en ligne sécurisée : HTTPS, CSP, consentement cookies (RGPD)',
    ],
    stack: ['React', 'SCSS', 'Node.js', 'MySQL', 'Stripe'],
    host: 'pharmacy.safad.eu',
    shots: {
      desktop: '/images/projects/pharmacy-desktop.webp',
      mobile: '/images/projects/pharmacy-mobile.webp',
    },
    note: 'Site de démonstration : les données sont fictives.',
  },
  'safad-ai': {
    title: 'Safad.ai — plateforme SaaS IA',
    meta: '2025 – présent · Projet en cours',
    badge: "Avec des outils d'IA",
    pitch:
      "Un espace de travail qui réunit des outils d'IA : rédaction, design, données et vidéo.",
    did: [
      'Je définis les besoins et les fonctionnalités',
      "Je développe avec l'aide d'outils d'IA, puis je relis et teste le code",
      'Je déploie et maintiens le site : Linux, Docker, Cloudflare',
    ],
    stack: ['Angular', 'TypeScript', 'Node.js', 'MySQL', 'Docker', 'Linux', 'Cloudflare'],
    host: 'safad.ai',
    shots: {
      desktop: '/images/projects/safad-desktop.webp',
      mobile: '/images/projects/safad-mobile.webp',
    },
  },
}

// order on the page: strongest proof first
const ORDER = ['pharmacie-ibn-qutaiba', 'safad-ai']

interface PortfolioProps {
  projects: ProjectRecord[]
  certificates: CertificateRecord[]
  loading: boolean
}

type Device = 'desktop' | 'mobile'
type Opened =
  | { kind: 'project'; project: ProjectRecord; study: CaseStudy }
  | { kind: 'cert'; cert: CertificateRecord }

function formatFrDate(dateStr: string): string {
  const dt = new Date(dateStr)
  if (Number.isNaN(dt.getTime())) return dateStr
  return dt.toLocaleDateString('fr-FR', { year: 'numeric', month: 'short' })
}

/** fallback when the API returns a project with no case study written yet */
function studyFrom(project: ProjectRecord): CaseStudy {
  return (
    CASE_STUDIES[project.slug] ?? {
      title: project.title_fr,
      meta: project.period,
      pitch: project.summary_fr,
      did: [],
      stack: project.stack,
      host: project.live_url.replace(/^https?:\/\//, '').replace(/\/$/, ''),
      shots: { desktop: project.image_url, mobile: project.image_url },
    }
  )
}

export function Portfolio({ projects, certificates, loading }: Readonly<PortfolioProps>) {
  const [opened, setOpened] = useState<Opened | null>(null)
  const [device, setDevice] = useState<Device>('desktop')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const close = () => setOpened(null)

  useDialogFocus(Boolean(opened), dialogRef, close)

  // no page scroll behind the open case study
  useEffect(() => {
    document.body.classList.toggle('pf-lock', Boolean(opened))
    return () => document.body.classList.remove('pf-lock')
  }, [opened])

  const webProjects = projects
    .filter((p) => p.category !== 'infrastructure') // IT support lives in Parcours
    .sort((a, b) => {
      const ia = ORDER.indexOf(a.slug)
      const ib = ORDER.indexOf(b.slug)
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib)
    })

  const openProject = (project: ProjectRecord) => {
    // phones open on the mobile view, larger screens on the desktop view
    setDevice(window.matchMedia('(max-width: 749px)').matches ? 'mobile' : 'desktop')
    setOpened({ kind: 'project', project, study: studyFrom(project) })
  }

  return (
    <section id="portfolio" className="pf" aria-labelledby="pf-title">
      <div className="pf_inner">
        <p className="pf_eyebrow">
          <span aria-hidden="true">{'//'}</span> 05 — Portfolio
        </p>
        <h2 id="pf-title" className="pf_title">
          Projets<span className="pf_dot">.</span>
        </h2>
        <p className="pf_lead">Ouvrez un projet pour le voir ici, sans quitter le site.</p>

        {loading ? (
          <div className="pf_grid">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          <ul className="pf_grid">
            {webProjects.map((project) => {
              const s = studyFrom(project)
              return (
                <li key={project.id} className="pf_card">
                  <button
                    type="button"
                    className="pf_open"
                    onClick={() => openProject(project)}
                    aria-label={`Voir l'étude de cas : ${s.title}`}
                  >
                    <span className="pf_browser" aria-hidden="true">
                      <span className="pf_bar">
                        <i />
                        <i />
                        <i />
                        <span className="pf_host">{s.host}</span>
                      </span>
                      <span className="pf_screen">
                        <img
                          src={asset(s.shots.desktop)}
                          alt=""
                          width={1200}
                          height={1285}
                          loading="lazy"
                        />
                      </span>
                    </span>
                    <span className="pf_meta">{s.meta}</span>
                    <span className="pf_name">
                      {s.title}
                      {s.badge && <span className="pf_badge">{s.badge}</span>}
                    </span>
                    <span className="pf_pitch">{s.pitch}</span>
                    <span className="pf_more">
                      Voir l&apos;étude de cas <span aria-hidden="true">→</span>
                    </span>
                  </button>
                  <ul className="pf_tags" aria-label={`${s.title} : technologies`}>
                    {s.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
        )}

        {certificates.length > 0 && (
          <div className="pf_certs">
            <h3 className="pf_certs-title">Certifications</h3>
            <ul className="pf_cert-list">
              {certificates.map((cert) => (
                <li key={cert.id}>
                  <button
                    type="button"
                    className="pf_cert"
                    onClick={() => setOpened({ kind: 'cert', cert })}
                    aria-label={`Voir le certificat : ${cert.title}`}
                  >
                    <img src={asset(cert.image_url)} alt="" width={480} height={320} loading="lazy" />
                    <span className="pf_cert-name">{cert.title}</span>
                    <span className="pf_cert-meta">
                      {cert.issuer} · {formatFrDate(cert.date_obtained)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {opened && (
        <div className="pf_backdrop">
          {/* click outside the window closes it (Escape works too) */}
          <button
            type="button"
            className="pf_scrim"
            aria-label="Fermer"
            tabIndex={-1}
            onClick={close}
          />
          <dialog
            ref={dialogRef}
            open
            className={`pf_dialog${opened.kind === 'cert' ? ' is-cert' : ''}`}
            aria-labelledby="pf-dialog-title"
          >
            <button type="button" className="pf_close" aria-label="Fermer" onClick={close}>
              <X size={20} aria-hidden="true" />
            </button>

            {opened.kind === 'project' ? (
              <div className="pf_study">
                <div className="pf_study-view">
                  <fieldset className="pf_devices">
                    <legend className="sr-only">Affichage</legend>
                    <button
                      type="button"
                      aria-pressed={device === 'desktop'}
                      onClick={() => setDevice('desktop')}
                    >
                      <Monitor size={16} aria-hidden="true" /> Ordinateur
                    </button>
                    <button
                      type="button"
                      aria-pressed={device === 'mobile'}
                      onClick={() => setDevice('mobile')}
                    >
                      <Smartphone size={16} aria-hidden="true" /> Mobile
                    </button>
                  </fieldset>
                  <div className={`pf_frame is-${device}`}>
                    <div className="pf_bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <span className="pf_host">{opened.study.host}</span>
                    </div>
                    {/* the full page: the recruiter scrolls it here */}
                    {/* a scrollable area must be reachable with the keyboard (WCAG 2.1.1) */}
                    <section
                      className="pf_scroll"
                      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
                      tabIndex={0}
                      aria-label="Capture de la page, faites défiler"
                    >
                      <img
                        key={device}
                        src={asset(opened.study.shots[device])}
                        alt={`Page d'accueil de ${opened.study.title}, version ${
                          device === 'desktop' ? 'ordinateur' : 'mobile'
                        }`}
                      />
                    </section>
                  </div>
                </div>

                <div className="pf_study-text">
                  <p className="pf_meta">{opened.study.meta}</p>
                  <h3 id="pf-dialog-title" className="pf_study-title">
                    {opened.study.title}
                  </h3>
                  {opened.study.badge && <p className="pf_badge">{opened.study.badge}</p>}
                  <p className="pf_study-pitch">{opened.study.pitch}</p>

                  {opened.study.did.length > 0 && (
                    <>
                      <h4 className="pf_label">Ce que j&apos;ai fait</h4>
                      <ul className="pf_did">
                        {opened.study.did.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  <h4 className="pf_label">Technologies</h4>
                  <ul className="pf_tags">
                    {opened.study.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>

                  {opened.study.note && <p className="pf_note">{opened.study.note}</p>}

                  {opened.project.live_url && (
                    <a
                      className="pf_live"
                      href={opened.project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Voir le site en ligne <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <figure className="pf_cert-view">
                <img src={asset(opened.cert.image_url)} alt={`Certificat ${opened.cert.title}`} />
                <figcaption>
                  <h3 id="pf-dialog-title" className="pf_study-title">
                    {opened.cert.title}
                  </h3>
                  <p className="pf_meta">
                    {opened.cert.issuer} · {formatFrDate(opened.cert.date_obtained)}
                  </p>
                </figcaption>
              </figure>
            )}
          </dialog>
        </div>
      )}
    </section>
  )
}
