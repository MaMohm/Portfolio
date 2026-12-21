import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Download } from 'lucide-react'
import { PROFILE } from '@data/portfolio'
import { asset } from '@utils/asset'
import './_header.scss'

export function Header() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    const onResize = () => {
      if (window.innerWidth >= 1025) setMenuOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  const navItems = [
    { href: '#hero', label: 'Accueil', aria: "Aller à l'accueil" },
    { href: '#about', label: 'À propos', aria: 'Aller à la section à propos' },
    { href: '#services', label: 'Services', aria: 'Aller aux services' },
    { href: '#experience', label: 'Parcours', aria: 'Aller au parcours professionnel' },
    { href: '#skills', label: 'Compétences', aria: 'Aller aux compétences' },
    { href: '#portfolio', label: 'Portfolio', aria: 'Aller au portfolio' },
    { href: '#contact', label: 'Contact', aria: 'Aller au contact' },
  ]

  return (
    <header className={`header${scrolled || !isHome ? ' scrolled' : ''}`}>
      <div className="container d-flex">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          {PROFILE.brand.split('.')[0]}
          <span className="logo_dot">.</span>
          {PROFILE.brand.split('.').slice(1).join('.')}
        </Link>

        <nav className={`nav${menuOpen ? ' active' : ''}`} aria-label="Navigation principale">
          <ul className="nav_list">
            {navItems.map((item) => (
              <li key={item.href}>
                {isHome ? (
                  <a
                    href={item.href}
                    aria-label={item.aria}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    to={`/${item.href}`}
                    aria-label={item.aria}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="right">
          {/* CV in one click from anywhere on the page */}
          <a className="cv-btn" href={asset(PROFILE.cvUrl)} download aria-label="Télécharger mon CV (PDF)">
            <Download size={16} aria-hidden="true" />
            <span>CV</span>
          </a>

          <button
            type="button"
            className={`burger${menuOpen ? ' active' : ''}`}
            aria-label="Menu mobile"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </div>
    </header>
  )
}
