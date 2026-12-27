import { Link } from 'react-router-dom'
import { PROFILE } from '@data/portfolio'
import { VIA_EMAIL } from '@utils/siteMode'
import '@styles/pages/_legal.scss'

export function LegalMentions() {
  return (
    <main id="main-content" className="legal-page">
      <div className="container legal-page__inner">
        <h1 className="legal-page__title">Mentions légales</h1>
        <p className="legal-page__updated mono">Mise à jour : décembre 2026</p>

        <section className="legal-page__section">
          <h2>Éditeur du site</h2>
          <p>
            <strong>{PROFILE.name}</strong>
            <br />
            {PROFILE.legalStatus}
            <br />
            SIREN : <span className="mono">{PROFILE.siren}</span> — SIRET :{' '}
            <span className="mono">{PROFILE.siret}</span>
            <br />
            TVA : {PROFILE.tvaMention}
            <br />
            Localisation : {PROFILE.city}, {PROFILE.region}, {PROFILE.country}
            <br />
            Courriel : <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <br />
            Site : <a href={PROFILE.siteUrl}>{PROFILE.siteHost}</a>
          </p>
        </section>

        <section className="legal-page__section">
          <h2>Hébergement</h2>
          <p>
            <strong>Interface statique :</strong> GitHub, Inc. (GitHub Pages) — 88 Colin P. Kelly Jr.
            St., San Francisco, CA 94107, États-Unis (Tél. : {PROFILE.hostPhone}).
            <br />
            <strong>{VIA_EMAIL ? 'Messagerie' : 'API & Base de données'} :</strong> Hostinger
            International Ltd. — 61 Lordou Vironos str., 6023 Larnaca, Chypre
            {VIA_EMAIL ? '' : ' (serveur VPS en Union européenne)'}.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble du contenu de ce site (textes, captures, code source et mise en page) est
            la propriété exclusive de {PROFILE.name}, sauf mention contraire. Toute reproduction sans
            autorisation écrite est interdite.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>Données personnelles &amp; Conditions</h2>
          <p>
            Consultez la <Link to="/confidentialite">Politique de confidentialité</Link> ainsi que
            les <Link to="/conditions-utilisation">Conditions générales d&apos;utilisation</Link>.
          </p>
        </section>
      </div>
    </main>
  )
}
