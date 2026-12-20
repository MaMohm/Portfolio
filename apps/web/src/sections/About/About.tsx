import { PROFILE } from '@data/portfolio'
import { asset } from '@utils/asset'
import { Reveal } from '@components/Reveal/Reveal'
import './_about.scss'

export function About() {
  return (
    <section id="about" className="about">
      <Reveal direction="up" className="container">
        <div className="grid">
          <div className="grid_item">
            <img
              width={560}
              height={453}
              src={asset(PROFILE.avatarUrl)}
              alt="Portrait professionnel de Marwan Mohammad"
              loading="lazy"
            />
          </div>
          <div className="grid_item">
            <h2 className="section_title">À propos</h2>
            <h3>Parcours &amp; Ingénierie Full-Stack</h3>
            <p>
              Je suis Marwan Mohammad, développeur web Full-Stack à Strasbourg. Avant le
              développement web, j&apos;ai travaillé 13 ans chez Al Hamza et Sellphone en support IT
              N1/N2 et en maintenance matérielle et logicielle (smartphones, ordinateurs portables
              et PC, réseaux locaux et virtualisation VMware).
            </p>
            <p>
              Aujourd&apos;hui je conçois des applications web de bout en bout : React, Angular et
              TypeScript côté interface, Node.js, PHP/Symfony et SQL/MySQL côté serveur, Docker,
              Linux et Cloudflare pour la mise en production, avec une attention particulière aux
              performances WebPerf, au SEO et à l&apos;accessibilité RGAA.
            </p>
            <p>
              <strong>Disponibilité :</strong> Strasbourg (Bas-Rhin 67 / Haut-Rhin 68) — CDI, CDD ou
              Alternance Bac+3 (Diplôme DWWM M2i / CCI Campus).
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
