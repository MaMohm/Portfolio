import { ArrowDown } from 'lucide-react'
import { PROFILE } from '@data/portfolio'
import { asset } from '@utils/asset'
import { HeroSocials } from './HeroSocials'
import './_hero.scss'

// Layout idea: 21st.dev "Minimalist Hero" — rewritten in SCSS, dark + one neon accent.
export function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero_inner">
        <div className="hero_text">
          <p className="hero_desc">
            React, TypeScript, Node.js, PHP/Symfony et Docker — appuyé par 13 ans en
            support IT et maintenance.
          </p>
          <a href="#portfolio" className="hero_link">
            Voir mes projets <ArrowDown aria-hidden="true" size={16} />
          </a>
        </div>

        <div className="hero_visual">
          <span className="hero_circle" aria-hidden="true" />
          <img
            className="hero_photo"
            src={asset(PROFILE.avatarUrl)}
            alt="Marwan Mohammad, développeur web Full-Stack"
            width={996}
            height={920}
            loading="eager"
            fetchPriority="high"
          />
        </div>

        <h1 id="hero-title" className="hero_title">
          <span className="hero_title-sm">Développeur Web</span>
          Marwan<span className="hero_dot">.</span>
        </h1>
      </div>

      <div className="hero_bottom">
        <HeroSocials />
      </div>
    </section>
  )
}
