import { Link } from 'react-router-dom'
import { PROFILE } from '@data/portfolio'
import '@styles/pages/_legal.scss'

export function Terms() {
  return (
    <main id="main-content" className="legal-page">
      <div className="container legal-page__inner">
        <h1 className="legal-page__title">Conditions générales d&apos;utilisation (CGU)</h1>
        <p className="legal-page__updated mono">Mise à jour : décembre 2026</p>

        <section className="legal-page__section">
          <h2>1. Objet</h2>
          <p>
            Les présentes Conditions Générales d&apos;Utilisation encadrent l&apos;accès et
            l&apos;utilisation du site portfolio <strong>{PROFILE.siteHost}</strong> édité par{' '}
            {PROFILE.name} ({PROFILE.legalStatus}).
          </p>
        </section>

        <section className="legal-page__section">
          <h2>2. Accès au site et aux démonstrations</h2>
          <p>
            Le site présente le parcours professionnel, les compétences techniques, les certificats
            et les études de cas de {PROFILE.name}. Les projets indiqués comme « Démo » reposent
            exclusivement sur des données fictives et ne constituent aucun service commercial ni
            médical actif.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>3. Utilisation loyale du formulaire et sécurité</h2>
          <p>
            L&apos;utilisateur s&apos;engage à ne pas détourner le formulaire de contact (spam,
            envoi automatisé, injection de contenu malveillant) et à ne pas tenter d&apos;accéder
            sans autorisation à l&apos;interface d&apos;administration.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>4. Propriété intellectuelle</h2>
          <p>
            Les contenus originaux, textes, visuels et certificats présentés restent la propriété de
            leurs auteurs respectifs. Toute réutilisation commerciale non autorisée est proscrite.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>5. Responsabilité &amp; Droit applicable</h2>
          <p>
            Les informations sont fournies de bonne foi et peuvent évoluer à tout moment. Pour toute
            question relative aux données personnelles, voir la{' '}
            <Link to="/confidentialite">Politique de confidentialité</Link>. Le présent site est
            soumis au droit français ; les tribunaux compétents sont ceux du ressort de{' '}
            {PROFILE.city}.
          </p>
        </section>
      </div>
    </main>
  )
}
