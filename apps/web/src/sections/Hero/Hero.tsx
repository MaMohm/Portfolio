import { PROFILE } from '@data/portfolio'
import { asset } from '@utils/asset'
import './_hero.scss'

export function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="grid">
          <div className="hero_left">
            <span>Développeur Web Full-Stack · Strasbourg</span>
            <h1>
              Bonjour, je suis <span className="name">{PROFILE.brand}</span>
            </h1>
            <p className="hero-description">
              Développeur Web Full-Stack spécialisé en React, Angular, TypeScript, Node.js,
              PHP/Symfony, MySQL, Linux, Docker et Cloudflare — appuyé par 13 ans en support IT
              N1/N2 et maintenance matérielle/logicielle.
            </p>
            <a href="#contact" className="btn" aria-label="Contactez Marwan Mohammad">
              Contactez-moi
            </a>
          </div>
          <div className="hero-right">
            <div className="hero-avatar">
              <img
                src={asset(PROFILE.avatarUrl)}
                alt="Photo de profil de Marwan Mohammad, développeur web Full-Stack"
                width={300}
                height={300}
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
