import { PROFILE } from '@data/portfolio'
import { VIA_EMAIL } from '@utils/siteMode'
import '@styles/pages/_legal.scss'

function EmailProcessing() {
  return (
    <ul>
      <li>
        <strong>Prise de contact :</strong> le formulaire n&apos;envoie rien au site. Il prépare un
        message dans votre logiciel de messagerie, que vous choisissez ou non d&apos;envoyer. Votre
        nom, votre adresse e-mail, votre organisation (facultative) et votre message sont alors
        reçus dans la messagerie professionnelle hébergée par Hostinger, afin de répondre à votre
        demande (Art. 6.1.b &amp; 6.1.f RGPD). Durée de conservation : <strong>12 mois</strong> à
        compter du dernier échange.
      </li>
      <li>
        <strong>Journaux d&apos;accès (GitHub Pages) :</strong> GitHub enregistre l&apos;adresse IP
        des visiteurs pour la sécurité de son service (Art. 6.1.f RGPD) et en fixe la durée de
        conservation, voir sa{' '}
        <a
          href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement"
          target="_blank"
          rel="noopener noreferrer"
        >
          déclaration de confidentialité
        </a>
        .
      </li>
    </ul>
  )
}

function ApiProcessing() {
  return (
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
  )
}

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
          {VIA_EMAIL ? <EmailProcessing /> : <ApiProcessing />}
        </section>

        <section className="legal-page__section">
          <h2>Cookies et stockage local</h2>
          <p>
            Ce site n&apos;utilise aucun cookie publicitaire ni analytique. Le seul élément stocké
            dans votre navigateur est la langue d&apos;affichage (<code>portfolio_locale</code>),
            strictement nécessaire.
            {!VIA_EMAIL && (
              <>
                {' '}
                Un cookie de session administrateur (<code>admin_sid</code>,{' '}
                <code>HttpOnly; Secure; SameSite=Strict</code>) est réservé à l&apos;éditeur.
              </>
            )}
          </p>
        </section>

        <section className="legal-page__section">
          <h2>Hébergeur et sous-traitants</h2>
          <table className="legal-page__table">
            <thead>
              <tr>
                <th>Prestataire</th>
                <th>Rôle</th>
                <th>Localisation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>GitHub, Inc.</td>
                <td>Hébergement du site (GitHub Pages)</td>
                <td>États-Unis (EU-US DPF &amp; Clauses contractuelles types)</td>
              </tr>
              <tr>
                <td>Hostinger International Ltd.</td>
                <td>
                  {VIA_EMAIL
                    ? 'Messagerie professionnelle'
                    : 'VPS API/MySQL, sauvegardes et messagerie SMTP'}
                </td>
                <td>Union européenne (France / Allemagne)</td>
              </tr>
            </tbody>
          </table>
          <p>
            Pour filtrer et acheminer les e-mails, Hostinger peut faire appel à des prestataires
            situés hors de l&apos;Union européenne (Clauses contractuelles types).
          </p>
        </section>

        <section className="legal-page__section">
          <h2>Vos droits (RGPD)</h2>
          <p>
            Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de
            limitation et d&apos;opposition, ainsi que du droit à la portabilité de vos données, en
            écrivant à <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>. Vous pouvez aussi saisir
            la{' '}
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
