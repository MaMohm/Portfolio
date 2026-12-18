import { Link } from 'react-router-dom'
import { RefreshCw, ArrowLeft } from 'lucide-react'
import '@styles/pages/_error.scss'

interface ServerErrorProps {
  onRetry?: () => void
}

export function ServerError({ onRetry }: ServerErrorProps) {
  return (
    <main id="main-content" className="error-page">
      <div className="container error-page__card">
        <span className="error-page__code mono">Erreur 500</span>
        <h1>Erreur interne du serveur</h1>
        <p>
          Une erreur technique inattendue est survenue. Veuillez réessayer dans quelques instants ou
          revenir à la page d&apos;accueil.
        </p>
        <div className="error-page__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => (onRetry ? onRetry() : window.location.reload())}
          >
            <RefreshCw size={16} aria-hidden="true" />
            <span>Réessayer</span>
          </button>
          <Link to="/" className="btn btn--secondary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Retour à l&apos;accueil</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
