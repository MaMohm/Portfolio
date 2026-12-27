import './_services.scss'

// Services grouped in 6 blocks: a short title + small tags for the details.
// To add something, put a tag in the right group; to add a group, add an object.

interface Group {
  label: string // small mono label
  title: string // the one line a recruiter reads
  tags: string[] // details
  big?: boolean // number-style title (e.g. "13 ans")
}

const GROUPS: Group[] = [
  {
    label: 'Développement',
    title: 'Applications SaaS, web et mobile',
    tags: ['React', 'Angular', 'TypeScript (typage strict)', 'Node.js', 'PHP'],
  },
  {
    label: 'Déploiement',
    title: 'Déploiement & Infrastructure',
    tags: ['Linux', 'Docker', 'Cloudflare'],
  },
  {
    label: 'Qualité',
    title: 'Git & CI/CD',
    tags: ['GitHub Actions', 'Tests automatisés', 'Revue de code', 'Agile / Scrum'],
  },
  {
    label: 'Sécurité',
    title: 'Sécurité & RGPD',
    tags: [
      'Validation Zod',
      'Authentification TOTP',
      'CSP',
      'Requêtes SQL paramétrées',
      'Anti-spam ALTCHA',
    ],
  },
  {
    label: 'Formation',
    title: 'DWWM — M2i / CCI Campus',
    tags: ['Meta Front-End', 'Meta Back-End', 'Meta Python', 'Azure Developer'],
  },
  {
    label: 'Support IT N1/N2',
    title: '13 ans',
    big: true,
    tags: [
      'Migration Windows & M365',
      'Accompagnement utilisateurs (Institut Aptees)',
      'Données sensibles (UNHCR)',
    ],
  },
]

export function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="services_inner">
        <p className="services_eyebrow">
          <span aria-hidden="true">{'//'}</span> 02 — Services
        </p>

        <h2 id="services-title" className="services_title">
          Développement Full-Stack<span className="services_dot">.</span>
        </h2>

        <ul className="services_grid">
          {GROUPS.map((g, i) => (
            <li key={g.label} className="services_group">
              <p className="services_label">
                <span className="services_index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {g.label}
              </p>
              <h3 className={`services_group-title${g.big ? ' is-big' : ''}`}>{g.title}</h3>
              <ul className="services_tags" aria-label={`${g.label} : détails`}>
                {g.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
