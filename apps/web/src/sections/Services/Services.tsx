import { Reveal } from '@components/Reveal/Reveal'
import { asset } from '@utils/asset'
import './_services.scss'

interface ClassicService {
  id: string
  icon: string
  alt: string
  title: string
  description: string
}

const LEFT_SERVICES: ClassicService[] = [
  {
    id: 'frontend',
    icon: '/images/sectors/feather-pointed-solid.svg',
    alt: 'Icône développement frontend',
    title: 'React, Angular & TypeScript',
    description:
      'Conception d’interfaces modernes, responsives et accessibles en React, Angular, TypeScript, HTML5 et SCSS modulaire.',
  },
  {
    id: 'backend',
    icon: '/images/sectors/laptop-code-solid.svg',
    alt: 'Icône développement backend',
    title: 'Node.js, PHP/Symfony & MySQL',
    description:
      'Développement d’API REST sécurisées (Fastify / Node.js, PHP/Symfony), validation Zod et bases de données MySQL indexées.',
  },
  {
    id: 'cloud',
    icon: '/images/sectors/rocket-solid.svg',
    alt: 'Icône infrastructure cloud',
    title: 'Linux, Docker & Cloudflare',
    description:
      'Déploiement conteneurisé sous Linux et Docker derrière Caddy et Cloudflare avec sauvegardes chiffrées et supervision.',
  },
  {
    id: 'education',
    icon: '/images/sectors/graduation-cap-solid.svg',
    alt: 'Icône formation continue',
    title: 'Formation & Certifications',
    description:
      'Diplôme DWWM (M2i / CCI Campus Strasbourg), certifications Meta (Front-End, Back-End, Python) et Microsoft Azure.',
  },
]

const RIGHT_SERVICES: ClassicService[] = [
  {
    id: 'tools',
    icon: '/images/sectors/gear-solid.svg',
    alt: 'Icône DevOps et CI/CD',
    title: 'Git, CI/CD & Qualité',
    description:
      'Pipelines GitHub Actions, tests automatisés, typage strict TypeScript et revue rigoureuse du code en équipe Agile/Scrum.',
  },
  {
    id: 'security',
    icon: '/images/sectors/shield-halved-solid.svg',
    alt: 'Icône sécurité et RGPD',
    title: 'Sécurité & Conformité RGPD',
    description:
      'CSP stricte, requêtes SQL paramétrées, authentification TOTP, protection anti-spam ALTCHA et respect des règles CNIL.',
  },
  {
    id: 'support',
    icon: '/images/sectors/lightbulb-solid.svg',
    alt: 'Icône support IT N1/N2',
    title: 'Support IT N1/N2 & Maintenance',
    description:
      '13 ans d’expérience en diagnostic matériel/logiciel (smartphones, PC portables et fixes), réseaux TCP/IP et VMware.',
  },
  {
    id: 'collab',
    icon: '/images/sectors/handshake-simple-solid.svg',
    alt: 'Icône accompagnement utilisateurs',
    title: 'Accompagnement & Vulgarisation',
    description:
      'Expérience en accompagnement utilisateurs (Institut Aptees) et gestion rigoureuse de données sensibles (UNHCR).',
  },
]

export function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <Reveal direction="up" className="section-header">
          <h2 className="section_title">Services &amp; Savoir-Faire</h2>
          <p>
            Développement Full-Stack moderne, infrastructure Linux/Docker et 13 ans d&apos;expertise
            en support technique N1/N2.
          </p>
        </Reveal>

        <div className="grid">
          <div className="grid_item">
            {LEFT_SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} direction="up" delayIndex={idx} className="service">
                <div className="service_icon">
                  <img src={asset(svc.icon)} alt={svc.alt} width={35} height={35} loading="lazy" />
                </div>
                <div className="service_content">
                  <h3>{svc.title}</h3>
                  <p>{svc.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid_item">
            {RIGHT_SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} direction="up" delayIndex={idx} className="service">
                <div className="service_icon">
                  <img src={asset(svc.icon)} alt={svc.alt} width={35} height={35} loading="lazy" />
                </div>
                <div className="service_content">
                  <h3>{svc.title}</h3>
                  <p>{svc.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
