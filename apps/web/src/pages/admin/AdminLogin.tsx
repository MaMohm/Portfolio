import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, ShieldCheck } from 'lucide-react'
import { apiJson, ApiError } from '@services/apiClient'
import './_admin.scss'

export function AdminLogin() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [totp, setTotp] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    if (!/^\d{6}$/.test(totp.trim())) {
      setError('Le code TOTP doit contenir exactement 6 chiffres.')
      return
    }

    setLoading(true)
    try {
      await apiJson<{ ok: boolean }>('/admin/login', {
        method: 'POST',
        body: JSON.stringify({ password, totp: totp.trim() }),
      })
      navigate('/admin', { replace: true })
    } catch (err) {
      if (err instanceof ApiError && err.status === 429) {
        setError('Trop de tentatives. Réessayez dans 15 minutes.')
      } else {
        setError('Identifiants invalides (mot de passe ou code TOTP).')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main id="main-content" className="admin-login">
      <form className="admin-login__card" onSubmit={handleSubmit}>
        <div className="admin-login__header">
          <div className="admin-login__badge">
            <ShieldCheck size={20} aria-hidden="true" />
            <span>Administration</span>
          </div>
          <h1>Connexion sécurisée</h1>
          <p>Authentification par mot de passe et code TOTP à usage unique.</p>
        </div>

        <div className="field-group">
          <label htmlFor="admin-password" className="field-label">
            Mot de passe
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            className="field-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="admin-totp" className="field-label">
            Code TOTP (6 chiffres)
          </label>
          <input
            id="admin-totp"
            type="text"
            inputMode="numeric"
            pattern="[0-9]{6}"
            maxLength={6}
            autoComplete="one-time-code"
            required
            className="field-input mono"
            value={totp}
            onChange={(e) => setTotp(e.target.value.replace(/\D/g, '').slice(0, 6))}
          />
        </div>

        {error && (
          <div role="alert" className="status-banner status-banner--error">
            {error}
          </div>
        )}

        <button type="submit" className="btn btn--primary" disabled={loading}>
          <Lock size={16} aria-hidden="true" />
          <span>{loading ? 'Vérification…' : 'Se connecter'}</span>
        </button>
      </form>
    </main>
  )
}
