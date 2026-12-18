import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { useLocale } from '@context/LocaleContext'
import '@styles/pages/_error.scss'

export function NotFound() {
  const { locale } = useLocale()
  const copy =
    locale === 'ar'
      ? {
          badge: 'خطأ 404',
          title: 'الصفحة غير موجودة',
          body: 'الرابط الذي طلبته غير متوفر أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية أو استعراض المشاريع.',
          home: 'العودة إلى الرئيسية',
          projects: 'استعراض المشاريع',
        }
      : locale === 'en'
        ? {
            badge: 'Error 404',
            title: 'Page Not Found',
            body: 'The page you requested does not exist or has moved. Return home or browse the portfolio projects.',
            home: 'Back to Home',
            projects: 'View Projects',
          }
        : {
            badge: 'Erreur 404',
            title: 'Page introuvable',
            body: "La page demandée n'existe pas ou a été déplacée. Vous pouvez revenir à l'accueil ou consulter mes projets.",
            home: "Retour à l'accueil",
            projects: 'Voir les projets',
          }

  return (
    <main id="main-content" className="error-page">
      <div className="container error-page__card">
        <span className="error-page__code mono">{copy.badge}</span>
        <h1>{copy.title}</h1>
        <p>{copy.body}</p>
        <div className="error-page__actions">
          <Link to="/" className="btn btn--primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{copy.home}</span>
          </Link>
          <Link to="/#portfolio" className="btn btn--secondary">
            <Compass size={16} aria-hidden="true" />
            <span>{copy.projects}</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
