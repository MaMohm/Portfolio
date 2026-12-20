import { Link } from 'react-router-dom'
import { PROFILE } from '@data/portfolio'
import { asset } from '@utils/asset'
import './_footer.scss'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="grid">
          <div className="grid_item">
            <p>&copy; 2026 {PROFILE.brand} — {PROFILE.name}</p>
          </div>

          <div className="grid_item">
            <ul className="header_socials_icon">
              <li className="icons">
                <a
                  href={PROFILE.linkedinUrl}
                  aria-label="Suivre Marwan Mohammad sur LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={asset('/images/social/icons8-linkedin.svg')}
                    alt="LinkedIn"
                    width={35}
                    height={35}
                    loading="lazy"
                  />
                </a>
              </li>
              <li className="icons">
                <a
                  href={PROFILE.githubUrl}
                  aria-label="Voir les projets de Marwan Mohammad sur GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={asset('/images/social/icons8-github.svg')}
                    alt="GitHub"
                    width={35}
                    height={35}
                    loading="lazy"
                  />
                </a>
              </li>
            </ul>
          </div>

          <div className="grid_item">
            <p>Tous droits réservés · Strasbourg, France</p>
            <nav className="footer-legal-links" aria-label="Liens légaux">
              <Link to="/mentions-legales">Mentions légales</Link>
              <Link to="/confidentialite">Confidentialité</Link>
              <Link to="/conditions-utilisation">CGU</Link>
              <Link to="/admin/login">Admin</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
