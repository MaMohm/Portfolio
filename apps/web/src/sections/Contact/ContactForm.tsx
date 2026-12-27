import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, Send } from 'lucide-react'
import { PROFILE } from '@data/portfolio'
import { apiJson } from '@services/apiClient'
import { solveAltchaChallenge, type AltchaChallenge } from '@utils/altchaSolver'

// The form works with or without the API server:
// - API configured (VITE_API_URL at build time): sent to the server, protected by ALTCHA.
// - No API (GitHub Pages today): opens the visitor's mail app with the message ready to send,
//   so nothing is lost and no error is shown. The site stores nothing in that case.

const HAS_API = Boolean((import.meta.env.VITE_API_URL as string | undefined)?.trim())

interface Errors {
  name?: string
  email?: string
  message?: string
}

function mailtoLink(name: string, email: string, company: string, message: string): string {
  const subject = `Contact portfolio — ${name}${company ? ` (${company})` : ''}`
  const body = `${message}\n\n— ${name}${company ? `, ${company}` : ''}\n${email}`
  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)

  const validate = (): Errors => {
    const next: Errors = {}
    if (name.trim().length < 2) next.name = 'Votre nom (2 caractères minimum).'
    if (!/^[^\s@]+@[^\s@.]+\.[^\s@]{2,}$/.test(email.trim())) next.email = 'Une adresse e-mail valide.'
    if (message.trim().length < 10) next.message = 'Un message de 10 caractères minimum.'
    return next
  }

  const openMail = () => {
    window.location.href = mailtoLink(name.trim(), email.trim(), company.trim(), message.trim())
    setStatus({
      kind: 'ok',
      text: 'Votre messagerie s’est ouverte avec le message prêt : il ne reste qu’à l’envoyer.',
    })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus(null)
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return

    if (!HAS_API) {
      openMail()
      return
    }

    if (!consent) return
    setSending(true)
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
      setStatus({ kind: 'ok', text: 'Message envoyé. Je vous réponds rapidement.' })
    } catch {
      // server down: fall back to the mail app instead of losing the message
      openMail()
    } finally {
      setSending(false)
    }
  }

  const fieldError = (text?: string) =>
    text && (
      <p className="ct_error">
        <AlertCircle size={15} aria-hidden="true" />
        <span>{text}</span>
      </p>
    )

  return (
    <form className="ct_form" onSubmit={handleSubmit} noValidate aria-labelledby="ct-form-title">
      <h3 id="ct-form-title" className="ct_form-title">
        Ou laissez-moi un message
      </h3>

      <div className="ct_row">
        <div className="ct_field">
          <label htmlFor="c-name">Nom *</label>
          <input
            id="c-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            required
          />
          {fieldError(errors.name)}
        </div>
        <div className="ct_field">
          <label htmlFor="c-email">E-mail *</label>
          <input
            id="c-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            required
          />
          {fieldError(errors.email)}
        </div>
      </div>

      <div className="ct_field">
        <label htmlFor="c-company">Entreprise (optionnel)</label>
        <input
          id="c-company"
          type="text"
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      <div className="ct_field">
        <label htmlFor="c-message">Message *</label>
        <textarea
          id="c-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          required
        />
        {fieldError(errors.message)}
      </div>

      {HAS_API ? (
        <label className="ct_consent">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>
            J&apos;accepte que mes données servent uniquement à répondre à ma demande (12 mois
            maximum), voir la <Link to="/confidentialite">politique de confidentialité</Link>.
          </span>
        </label>
      ) : (
        <p className="ct_note">
          Le bouton ouvre votre messagerie avec le message prêt à envoyer. Vos données servent
          uniquement à répondre à votre demande et sont conservées 12 mois après notre dernier
          échange. Voir la{' '}
          {/* new tab: the visitor keeps the message being written */}
          <Link to="/confidentialite" target="_blank">
            politique de confidentialité
          </Link>{' '}
          (nouvel onglet).
        </p>
      )}

      <button
        type="submit"
        className="ct_btn is-primary ct_submit"
        disabled={sending || (HAS_API && !consent)}
      >
        <Send size={16} aria-hidden="true" />
        {sending ? 'Envoi…' : 'Envoyer le message'}
      </button>

      <output className={`ct_form-status is-${status?.kind ?? 'none'}`} aria-live="polite">
        {status?.text ?? ''}
      </output>
    </form>
  )
}
