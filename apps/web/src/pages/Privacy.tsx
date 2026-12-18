import { PROFILE } from '@data/portfolio'
import '@styles/pages/_legal.scss'

export function Privacy() {
  return (
    <main id="main-content" className="legal-page">
      <div className="container legal-page__inner">
        <h1 className="legal-page__title">Politique de confidentialité</h1>
        <p className="legal-page__updated mono">Mise à jour : décembre 2026</p>

        <section className="legal-page__section">
          <h2>Responsable du traitement</h2>
          <p>
            {PROFILE.name} — {PROFILE.legalStatus}
            <br />
            SIREN : <span className="mono">{PROFILE.siren}</span> — SIRET :{' '}
            <span className="mono">{PROFILE.siret}</span>
            <br />
            Courriel : <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </p>
        </section>

        <section className="legal-page__section">
          <h2>Données collectées, finalités et conservation</h2>
          <ul>
            <li>
              <strong>Formulaire de contact :</strong> nom, adresse e-mail, organisation
              (facultative) et message, stockés dans la base MySQL sur VPS européen et transmis par
              courriel SMTP afin de répondre à votre demande (Art. 6.1.b &amp; 6.1.f RGPD). Durée de
              conservation : <strong>12 mois</strong> maximum, avec suppression automatique.
            </li>
            <li>
              <strong>Protection anti-spam (ALTCHA) :</strong> preuve de calcul locale côté
              navigateur sans cookie tiers ni suivi comportemental.
            </li>
            <li>
              <strong>Journaux serveur :</strong> adresse IP, horodatage et code de réponse pour la
              sécurité et la prévention des abus (conservation courte limitée à 14 jours côté VPS).
            </li>
          </ul>
        </section>

        <section className="legal-page__section">
          <h2>Cookies et stockage local</h2>
          <p>
            Ce site n&apos;utilise aucun cookie publicitaire ni analytique. Seuls les éléments
            strictement nécessaires sont stockés : préférences d&apos;affichage (
            <code>portfolio_theme</code>, <code>portfolio_locale</code>), brouillon de session du
            formulaire (<code>portfolio_contact_draft</code>), et cookie de session administrateur (
            <code>admin_sid</code>, <code>HttpOnly; Secure; SameSite=Strict</code>) réservé à
            l&apos;éditeur.
          </p>
        </section>

        <section className="legal-page__section">
          <h2>Sous-traitants</h2>
          <table className="legal-page__table">
            <thead>
              <tr>
                <th>Sous-traitant</th>
                <th>Rôle</th>
                <th>Localisation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Cloudflare, Inc.</td>
                <td>Distribution statique, protection réseau</td>
                <td>États-Unis (EU-US DPF &amp; Clauses contractuelles types)</td>
              </tr>
              <tr>
                <td>Hostinger International Ltd.</td>
                <td>VPS API/MySQL, sauvegardes et messagerie SMTP</td>
                <td>Union européenne (France / Allemagne)</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="legal-page__section">
          <h2>Vos droits (RGPD)</h2>
          <p>
            Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de
            limitation et d&apos;opposition en écrivant à{' '}
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>, ainsi que du droit de saisir la{' '}
            <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer">
              CNIL
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  )
}
