import { Link, useLocation } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Download } from 'lucide-react'
import { PROFILE } from '@data/portfolio'
import { asset } from '@utils/asset'
import './_footer.scss'

// Dark footer: brand + three short columns (sections, contact, legal), then © and "back to top".
// The admin login is no longer linked here (it stays reachable at /admin/login).

const SECTIONS = [
  { href: '#about', label: 'À propos' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Parcours' },
  { href: '#skills', label: 'Compétences' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#contact', label: 'Contact' },
]

const LEGAL = [
  { to: '/mentions-legales', label: 'Mentions légales' },
  { to: '/confidentialite', label: 'Confidentialité' },
  { to: '/conditions-utilisation', label: 'CGU' },
]

const YEAR = new Date().getFullYear() // computed once when the site loads

export function Footer() {
  const isHome = useLocation().pathname === '/'

  const toTop = () => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <footer className="ft">
      <div className="ft_inner">
        <div className="ft_top">
          <div className="ft_brand">
            <Link to="/" className="ft_logo" aria-label="Accueil">
              {PROFILE.brand.split('.')[0]}
              <span className="ft_dot">.</span>
              {PROFILE.brand.split('.').slice(1).join('.')}
            </Link>
            <p className="ft_tagline">Développeur Web Full-Stack — React · TypeScript · Node.js</p>
            <a className="ft_mail" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
          </div>

          <nav className="ft_col" aria-label="Sections du site">
            <h2 className="ft_label">Sections</h2>
            <ul>
              {SECTIONS.map((s) => (
                <li key={s.href}>
                  {isHome ? <a href={s.href}>{s.label}</a> : <Link to={`/${s.href}`}>{s.label}</Link>}
                </li>
              ))}
            </ul>
          </nav>

          <div className="ft_col">
            <h2 className="ft_label">Me suivre</h2>
            <ul>
              <li>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={asset(PROFILE.cvUrl)} download>
                  CV (PDF) <Download size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <nav className="ft_col" aria-label="Liens légaux">
            <h2 className="ft_label">Légal</h2>
            <ul>
              {LEGAL.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* large faint name, decorative */}
        <p className="ft_word" aria-hidden="true">
          Marwan<span>.</span>
        </p>

        <div className="ft_bottom">
          <p>
            © {YEAR} {PROFILE.name}
          </p>
          <button type="button" className="ft_top-btn" onClick={toTop}>
            Haut de page <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
