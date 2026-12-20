import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, Mail, Send } from 'lucide-react'
import { PROFILE } from '@data/portfolio'
import { apiJson } from '@services/apiClient'
import { solveAltchaChallenge, type AltchaChallenge } from '@utils/altchaSolver'
import { asset } from '@utils/asset'
import { Reveal } from '@components/Reveal/Reveal'
import './_contact.scss'

const DRAFT_KEY = 'portfolio_contact_draft'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<{ kind: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as Partial<{
        name: string
        email: string
        company: string
        message: string
      }>
      if (typeof parsed.name === 'string') setName(parsed.name)
      if (typeof parsed.email === 'string') setEmail(parsed.email)
      if (typeof parsed.company === 'string') setCompany(parsed.company)
      if (typeof parsed.message === 'string') setMessage(parsed.message)
    } catch {
      // Ignore draft errors
    }
  }, [])

  useEffect(() => {
    try {
      if (!name && !email && !company && !message) {
        window.sessionStorage.removeItem(DRAFT_KEY)
      } else {
        window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ name, email, company, message }))
      }
    } catch {
      // Ignore storage errors
    }
  }, [name, email, company, message])

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (name.trim().length < 2) next.name = 'Veuillez saisir votre nom (2 caractères minimum).'
    if (!/^[^\s@]+@[^\s@.]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = 'Veuillez saisir une adresse e-mail valide.'
    }
    if (message.trim().length < 10) {
      next.message = 'Veuillez écrire un message de 10 caractères minimum.'
    }
    return next
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus(null)
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0 || !consent) return

    setSubmitting(true)
    try {
      const challenge = await apiJson<AltchaChallenge>('/challenge', { method: 'GET' })
      const solution = await solveAltchaChallenge(challenge)

      await apiJson<{ status: string }>('/contact', {
        method: 'POST',
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          message: message.trim(),
          challenge: solution,
          consent: true,
        }),
      })

      setName('')
      setEmail('')
      setCompany('')
      setMessage('')
      setConsent(false)
      window.sessionStorage.removeItem(DRAFT_KEY)
      setStatus({
        kind: 'success',
        text: 'Message envoyé et enregistré avec succès. Je vous répondrai rapidement.',
      })
    } catch {
      setStatus({
        kind: 'error',
        text: `L'envoi serveur a échoué. Vous pouvez réessayer ou écrire à ${PROFILE.email}.`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="contact">
      <Reveal direction="up" className="container">
        <div className="section_header">
          <img
            src={asset('/images/sectors/headset-solid.svg')}
            alt="Icône contact"
            width={35}
            height={35}
            loading="lazy"
          />
          <h2 className="section_title">Contact</h2>
          <p>
            N&apos;hésitez pas à me contacter pour une opportunité CDI, CDD, Alternance Bac+3 ou un
            projet web Full-Stack.
          </p>
        </div>

        <div className="contact_cards">
          <a href={`mailto:${PROFILE.email}`} className="contact_card">
            <Mail size={26} aria-hidden="true" />
            <strong>Email</strong>
            <span>{PROFILE.email}</span>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact_card"
          >
            <img src={asset('/images/social/icons8-linkedin.svg')} alt="LinkedIn" width={28} height={28} />
            <strong>LinkedIn</strong>
            <span>Profil Professionnel</span>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact_card"
          >
            <img src={asset('/images/social/icons8-github.svg')} alt="GitHub" width={28} height={28} />
            <strong>GitHub</strong>
            <span>Mes Projets &amp; Code</span>
          </a>
        </div>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form__row">
            <div className="field-group">
              <label htmlFor="c-name" className="field-label">
                Nom complet *
              </label>
              <input
                id="c-name"
                type="text"
                autoComplete="name"
                required
                className="field-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && (
                <p className="field-error">
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="c-email" className="field-label">
                Adresse e-mail *
              </label>
              <input
                id="c-email"
                type="email"
                autoComplete="email"
                required
                className="field-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && (
                <p className="field-error">
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="c-company" className="field-label">
              Entreprise / Organisation (optionnel)
            </label>
            <input
              id="c-company"
              type="text"
              autoComplete="organization"
              className="field-input"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <div className="field-group">
            <label htmlFor="c-message" className="field-label">
              Votre message *
            </label>
            <textarea
              id="c-message"
              required
              rows={5}
              className="field-textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && (
              <p className="field-error">
                <AlertCircle size={15} aria-hidden="true" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <label className="form__consent">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              required
            />
            <span>
              J&apos;accepte que mes données soient traitées uniquement pour répondre à ma demande
              et conservées 12 mois maximum conformément à la{' '}
              <Link to="/confidentialite">Politique de confidentialité</Link>.
            </span>
          </label>

          {status && (
            <div
              role="status"
              aria-live="polite"
              className={`status-banner status-banner--${status.kind}`}
            >
              {status.text}
            </div>
          )}

          <button type="submit" className="btn" disabled={submitting || !consent}>
            <Send size={16} aria-hidden="true" />
            <span>{submitting ? 'Vérification ALTCHA & envoi…' : 'Envoyer le message'}</span>
          </button>

          <p className="form__notice">
            <strong>Recherche active :</strong> CDI, CDD ou Alternance Bac+3 en développement web
            Full-Stack (Strasbourg · Bas-Rhin 67 / Haut-Rhin 68)
          </p>
        </form>
      </Reveal>
    </section>
  )
}
