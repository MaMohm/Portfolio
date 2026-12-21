import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { PROFILE } from '@data/portfolio'
import { asset } from '@utils/asset'
import { ContactForm } from './ContactForm'
import './_contact.scss'

// Direct contact first (copy the e-mail or open the mail app in one click), with a form next
// to it that also works without the API server (see ContactForm.tsx).

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      // older browsers: select a hidden field and copy
      const field = document.createElement('textarea')
      field.value = PROFILE.email
      document.body.appendChild(field)
      field.select()
      document.execCommand('copy')
      field.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="ct" aria-labelledby="ct-title">
      <div className="ct_inner">
        <p className="ct_eyebrow">
          <span aria-hidden="true">{'//'}</span> 06 — Contact
        </p>
        <h2 id="ct-title" className="ct_title">
          Travaillons ensemble<span className="ct_dot">.</span>
        </h2>
        <p className="ct_lead">Une opportunité, un projet ? Écrivez-moi, je réponds rapidement.</p>

        <div className="ct_main">
          <div className="ct_mail">
            <a className="ct_address" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            <div className="ct_actions">
              <button type="button" className="ct_btn is-primary" onClick={copyEmail}>
                {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                {copied ? 'Copié' : "Copier l'adresse"}
              </button>
              <a className="ct_btn" href={`mailto:${PROFILE.email}`}>
                <Mail size={18} aria-hidden="true" /> Écrire un e-mail
              </a>
            </div>
            <output className="ct_live" aria-live="polite">
              {copied ? 'Adresse copiée dans le presse-papiers.' : ''}
            </output>

          <ul className="ct_links">
            <li>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <span className="ct_link-label">LinkedIn</span>
                <span className="ct_link-meta">Profil professionnel</span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                <span className="ct_link-label">GitHub</span>
                <span className="ct_link-meta">Code et projets</span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={asset(PROFILE.cvUrl)} download>
                <span className="ct_link-label">CV</span>
                <span className="ct_link-meta">PDF à télécharger</span>
                <Download size={20} aria-hidden="true" />
              </a>
            </li>
          </ul>

          <p className="ct_status">
            <span className="ct_pulse" aria-hidden="true" />
            <strong>Disponible</strong> — Freelance · Remote · Sur site · CDI · CDD · Strasbourg (67 /
            68)
          </p>
          </div>
  
          <ContactForm />
        </div>

      </div>
    </section>
  )
}
