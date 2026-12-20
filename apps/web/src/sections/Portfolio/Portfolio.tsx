import { useRef, useState } from 'react'
import { ExternalLink, X } from 'lucide-react'
import {
  PROFILE,
  type CertificateRecord,
  type ProjectRecord,
} from '@data/portfolio'
import { useDialogFocus } from '@hooks/useDialogFocus'
import { asset } from '@utils/asset'
import { Reveal } from '@components/Reveal/Reveal'
import { SkeletonCard } from '@components/Skeleton/Skeleton'
import './_portfolio.scss'

interface PortfolioProps {
  projects: ProjectRecord[]
  certificates: CertificateRecord[]
  loading: boolean
}

type ClassicFilter = 'all' | 'web' | 'cloud' | 'design' | 'maintenance'

const FILTER_LABELS: Array<{ key: ClassicFilter; label: string }> = [
  { key: 'all', label: 'Tous' },
  { key: 'web', label: 'Développement Web' },
  { key: 'cloud', label: 'Cloud & Infra' },
  { key: 'design', label: 'Design' },
  { key: 'maintenance', label: 'Technique' },
]

function projectToFilter(cat: ProjectRecord['category']): ClassicFilter {
  if (cat === 'infrastructure') return 'cloud'
  if (cat === 'design') return 'design'
  return 'web'
}

function formatFrDate(dateStr: string): string {
  const dt = new Date(dateStr)
  if (Number.isNaN(dt.getTime())) return dateStr
  return dt.toLocaleDateString('fr-FR', { year: 'numeric', month: 'short' })
}

export function Portfolio({ projects, certificates, loading }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<ClassicFilter>('all')
  const [selected, setSelected] = useState<ProjectRecord | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useDialogFocus(Boolean(selected), dialogRef, () => setSelected(null))

  const countFor = (key: ClassicFilter) => {
    if (key === 'all') return projects.length + certificates.length
    const pCount = projects.filter((p) => projectToFilter(p.category) === key).length
    const cCount = certificates.filter((c) => c.category === key).length
    return pCount + cCount
  }

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => projectToFilter(p.category) === activeFilter)

  const visibleCertificates =
    activeFilter === 'all'
      ? certificates
      : certificates.filter((c) => c.category === activeFilter)

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <Reveal direction="up" className="section_header">
          <h2 className="section_title">Portfolio &amp; Certifications</h2>
          <p>
            Études de cas réelles en production et certifications obtenues en développement web,
            cloud et maintenance technique.
          </p>
        </Reveal>

        <ul className="portfolio-filters" role="tablist" aria-label="Filtrer le portfolio">
          {FILTER_LABELS.map((f) => (
            <li key={f.key}>
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === f.key}
                className={`filter-btn${activeFilter === f.key ? ' active' : ''}`}
                onClick={() => setActiveFilter(f.key)}
              >
                {f.label} ({countFor(f.key)})
              </button>
            </li>
          ))}
        </ul>

        {loading ? (
          <div className="portfolio-grid">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          visibleProjects.length > 0 && (
            <div className="grid portfolio-grid" id="portfolioGrid">
              {visibleProjects.map((project) => (
                <div key={project.id} className="grid_item portfolio-item animate-in">
                  <div className="card">
                    <div className="card_media_wrap">
                      <img
                        src={asset(project.image_url || '/images/case-safad.webp')}
                        alt={`Capture du projet ${project.title_fr}`}
                        className="card_image"
                        width={600}
                        height={400}
                        loading="lazy"
                      />
                    </div>
                    <div className="card_inner">
                      <h3 className="card_title">{project.title_fr}</h3>
                      <p className="category">
                        {project.category} · <span className="mono">{project.period}</span>
                      </p>
                      <p className="card_summary">{project.summary_fr}</p>
                      <div className="card_skills">
                        {project.stack.slice(0, 5).map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </div>
                    <div className="card_overlay">
                      <button
                        type="button"
                        title="Voir les détails du projet"
                        aria-label={`Voir les détails de ${project.title_fr}`}
                        onClick={() => setSelected(project)}
                      >
                        +
                      </button>
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Voir le site en ligne"
                          aria-label={`Ouvrir ${project.title_fr}`}
                        >
                          <ExternalLink size={22} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {visibleCertificates.length > 0 && (
          <div>
            <h3 className="certificates-heading">
              Mes {visibleCertificates.length} Certifications Principales
            </h3>
            <div className="grid certificates-grid" id="certificatesGrid">
              {visibleCertificates.map((cert) => (
                <div key={cert.id} className="grid_item portfolio-item animate-in">
                  <div className="card certificate-card">
                    <div className="card_media_wrap">
                      <img
                        src={asset(cert.image_url)}
                        alt={`Certificat ${cert.title}`}
                        className="card_image certificate-image"
                        width={480}
                        height={320}
                        loading="lazy"
                      />
                      <div className="watermark" aria-hidden="true">
                        PORTFOLIO MARWAN
                      </div>
                    </div>

                    <div className="card_inner">
                      <h3 className="card_title">{cert.title}</h3>
                      <p className="category">{cert.issuer}</p>
                      <div className="card_date mono">{formatFrDate(cert.date_obtained)}</div>
                      <div className="card_skills">
                        {cert.skills.slice(0, 3).map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>

                    <div className="card_overlay">
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Voir mes projets sur GitHub"
                        aria-label={`Voir le profil GitHub pour ${cert.title}`}
                      >
                        +
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="portfolio-cta">
          <a
            href={PROFILE.githubUrl}
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Voir tous mes projets sur GitHub"
          >
            Voir mes projets sur GitHub
          </a>
        </div>
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <dialog
            ref={dialogRef}
            open
            className="modal-panel"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-panel__header">
              <div>
                <p className="category">
                  {selected.category} · <span className="mono">{selected.period}</span>
                </p>
                <h3 id="project-modal-title">{selected.title_fr}</h3>
              </div>
              <button
                type="button"
                className="modal-panel__close"
                aria-label="Fermer"
                onClick={() => setSelected(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {selected.image_url && (
              <img
                src={asset(selected.image_url)}
                alt={selected.title_fr}
                className="modal-panel__image"
              />
            )}

            <p>{selected.summary_fr}</p>

            <div className="card_skills">
              {selected.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="modal-panel__footer">
              {selected.live_url && (
                <a
                  href={selected.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  Voir en ligne
                </a>
              )}
              {selected.github_url && (
                <a
                  href={selected.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary"
                >
                  GitHub
                </a>
              )}
            </div>
          </dialog>
        </div>
      )}
    </section>
  )
}
