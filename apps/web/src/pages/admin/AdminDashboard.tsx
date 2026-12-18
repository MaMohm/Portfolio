import React, { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Award,
  Check,
  Copy,
  FolderKanban,
  ImagePlus,
  LogOut,
  Mail,
  Plus,
  Trash2,
  Wrench,
} from 'lucide-react'
import { apiJson, apiUrl, ApiError } from '@services/apiClient'
import { PageSkeleton } from '@components/Skeleton/Skeleton'
import './_admin.scss'

type Tab = 'messages' | 'projects' | 'skills' | 'certificates' | 'uploads'
type Range = '7d' | '30d' | '90d'

interface AnalyticsData {
  range: Range
  days: number
  messagesInRange: number
  totalMessages: number
  unreadMessages: number
  publishedProjects: number
  totalProjects: number
  publishedSkills: number
  publishedCertificates: number
  totalUploads: number
}

interface AdminMessage {
  id: number
  name: string
  email: string
  company: string
  message: string
  status: 'unread' | 'read' | 'archived'
  created_at: string
}

interface AdminProject {
  id: number
  slug: string
  title_fr: string
  category: 'fullstack' | 'infrastructure' | 'ecommerce' | 'design'
  status: 'live' | 'active-dev' | 'demo'
  period: string
  published: boolean
}

interface AdminSkill {
  id: number
  name: string
  category: 'frontend' | 'backend' | 'devops' | 'design' | 'methodologies'
  proficiency: number
  published: boolean
}

interface AdminCertificate {
  id: number
  title: string
  issuer: string
  category: 'web' | 'cloud' | 'design' | 'maintenance'
  date_obtained: string
  published: boolean
}

interface AdminUpload {
  id: number
  filename: string
  url: string
  original_name: string
  mime_type: string
  size_bytes: number
  created_at: string
}

const RANGE_LABELS: Record<Range, string> = {
  '7d': '7 derniers jours',
  '30d': '30 derniers jours',
  '90d': '90 derniers jours',
}

const MAX_CLIENT_UPLOAD_BYTES = 2 * 1024 * 1024
const ALLOWED_MIME = new Set(['image/png', 'image/jpeg', 'image/webp'])

export function AdminDashboard() {
  const navigate = useNavigate()
  const [authChecking, setAuthChecking] = useState(true)
  const [tab, setTab] = useState<Tab>('messages')
  const [range, setRange] = useState<Range>('30d')
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [messages, setMessages] = useState<AdminMessage[]>([])
  const [projects, setProjects] = useState<AdminProject[]>([])
  const [skills, setSkills] = useState<AdminSkill[]>([])
  const [certificates, setCertificates] = useState<AdminCertificate[]>([])
  const [uploads, setUploads] = useState<AdminUpload[]>([])
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(null)
  const [copiedId, setCopiedId] = useState<number | null>(null)

  // Quick-add form states
  const [projSlug, setProjSlug] = useState('')
  const [projTitle, setProjTitle] = useState('')
  const [projSummary, setProjSummary] = useState('')
  const [projCategory, setProjCategory] = useState<AdminProject['category']>('fullstack')
  const [projStack, setProjStack] = useState('React, TypeScript, Node.js')

  const [skillName, setSkillName] = useState('')
  const [skillCat, setSkillCat] = useState<AdminSkill['category']>('frontend')
  const [skillPct, setSkillPct] = useState(80)

  const [certTitle, setCertTitle] = useState('')
  const [certIssuer, setCertIssuer] = useState('')
  const [certDate, setCertDate] = useState('2026-01-15')
  const [certCat, setCertCat] = useState<AdminCertificate['category']>('web')

  const handleUnauthorized = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.status === 401) {
        navigate('/admin/login', { replace: true })
        return true
      }
      return false
    },
    [navigate],
  )

  const loadAnalytics = useCallback(
    async (selectedRange: Range) => {
      try {
        const data = await apiJson<AnalyticsData>(`/admin/analytics?range=${selectedRange}`)
        setAnalytics(data)
      } catch (err) {
        handleUnauthorized(err)
      }
    },
    [handleUnauthorized],
  )

  const loadTabData = useCallback(
    async (currentTab: Tab) => {
      try {
        if (currentTab === 'messages') {
          const res = await apiJson<{ data: AdminMessage[] }>('/admin/messages?page=1&limit=30')
          setMessages(res.data)
        } else if (currentTab === 'projects') {
          const res = await apiJson<{ data: AdminProject[] }>('/admin/projects')
          setProjects(res.data)
        } else if (currentTab === 'skills') {
          const res = await apiJson<{ data: AdminSkill[] }>('/admin/skills')
          setSkills(res.data)
        } else if (currentTab === 'certificates') {
          const res = await apiJson<{ data: AdminCertificate[] }>('/admin/certificates')
          setCertificates(res.data)
        } else if (currentTab === 'uploads') {
          const res = await apiJson<{ data: AdminUpload[] }>('/admin/uploads')
          setUploads(res.data)
        }
      } catch (err) {
        if (!handleUnauthorized(err)) {
          setFeedback({ kind: 'error', text: 'Impossible de charger les données.' })
        }
      }
    },
    [handleUnauthorized],
  )

  useEffect(() => {
    apiJson<{ authenticated: boolean }>('/admin/me')
      .then(() => {
        setAuthChecking(false)
        void loadAnalytics(range)
        void loadTabData(tab)
      })
      .catch(() => {
        navigate('/admin/login', { replace: true })
      })
  }, [navigate]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!authChecking) void loadAnalytics(range)
  }, [authChecking, range, loadAnalytics])

  useEffect(() => {
    if (!authChecking) void loadTabData(tab)
  }, [authChecking, tab, loadTabData])

  const handleLogout = async () => {
    await apiJson('/admin/logout', { method: 'POST' }).catch(() => undefined)
    navigate('/admin/login', { replace: true })
  }

  const updateMessageStatus = async (id: number, status: AdminMessage['status']) => {
    try {
      await apiJson(`/admin/messages/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)))
      void loadAnalytics(range)
    } catch (err) {
      handleUnauthorized(err)
    }
  }

  const deleteMessage = async (id: number) => {
    try {
      await apiJson(`/admin/messages/${id}`, { method: 'DELETE' })
      setMessages((prev) => prev.filter((m) => m.id !== id))
      void loadAnalytics(range)
    } catch (err) {
      handleUnauthorized(err)
    }
  }

  const createProject = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback(null)
    try {
      await apiJson('/admin/projects', {
        method: 'POST',
        body: JSON.stringify({
          slug: projSlug.trim().toLowerCase(),
          title_fr: projTitle.trim(),
          title_en: projTitle.trim(),
          title_ar: projTitle.trim(),
          summary_fr: projSummary.trim(),
          summary_en: projSummary.trim(),
          summary_ar: projSummary.trim(),
          category: projCategory,
          status: 'live',
          period: '2026',
          stack: projStack.split(',').map((s) => s.trim()).filter(Boolean),
          image_url: '/images/case-safad.webp',
          live_url: '',
          github_url: '',
          featured: false,
          published: true,
          display_order: 10,
        }),
      })
      setProjSlug('')
      setProjTitle('')
      setProjSummary('')
      setFeedback({ kind: 'success', text: 'Projet enregistré.' })
      void loadTabData('projects')
      void loadAnalytics(range)
    } catch (err) {
      setFeedback({ kind: 'error', text: err instanceof Error ? err.message : 'Erreur création projet' })
    }
  }

  const deleteProject = async (id: number) => {
    await apiJson(`/admin/projects/${id}`, { method: 'DELETE' })
    setProjects((prev) => prev.filter((p) => p.id !== id))
    void loadAnalytics(range)
  }

  const createSkill = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback(null)
    try {
      await apiJson('/admin/skills', {
        method: 'POST',
        body: JSON.stringify({
          name: skillName.trim(),
          category: skillCat,
          proficiency: Number(skillPct),
          display_order: 10,
          published: true,
        }),
      })
      setSkillName('')
      setFeedback({ kind: 'success', text: 'Compétence ajoutée.' })
      void loadTabData('skills')
      void loadAnalytics(range)
    } catch (err) {
      setFeedback({ kind: 'error', text: err instanceof Error ? err.message : 'Erreur compétence' })
    }
  }

  const deleteSkill = async (id: number) => {
    await apiJson(`/admin/skills/${id}`, { method: 'DELETE' })
    setSkills((prev) => prev.filter((s) => s.id !== id))
    void loadAnalytics(range)
  }

  const createCertificate = async (e: React.FormEvent) => {
    e.preventDefault()
    setFeedback(null)
    try {
      await apiJson('/admin/certificates', {
        method: 'POST',
        body: JSON.stringify({
          title: certTitle.trim(),
          issuer: certIssuer.trim(),
          category: certCat,
          date_obtained: certDate,
          skills: ['Web', 'Cloud'],
          image_url: '/images/certificates/cert-meta-frontend.jpg',
          published: true,
          display_order: 10,
        }),
      })
      setCertTitle('')
      setCertIssuer('')
      setFeedback({ kind: 'success', text: 'Certificat enregistré.' })
      void loadTabData('certificates')
      void loadAnalytics(range)
    } catch (err) {
      setFeedback({ kind: 'error', text: err instanceof Error ? err.message : 'Erreur certificat' })
    }
  }

  const deleteCertificate = async (id: number) => {
    await apiJson(`/admin/certificates/${id}`, { method: 'DELETE' })
    setCertificates((prev) => prev.filter((c) => c.id !== id))
    void loadAnalytics(range)
  }

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setFeedback(null)
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    if (!ALLOWED_MIME.has(file.type)) {
      setFeedback({ kind: 'error', text: 'Format refusé : PNG, JPEG ou WebP uniquement.' })
      return
    }
    if (file.size > MAX_CLIENT_UPLOAD_BYTES) {
      setFeedback({ kind: 'error', text: 'Fichier trop volumineux (maximum 2 Mo).' })
      return
    }

    const formData = new FormData()
    formData.append('file', file)

    try {
      await apiJson('/admin/uploads', { method: 'POST', body: formData })
      setFeedback({ kind: 'success', text: 'Image validée et téléversée.' })
      void loadTabData('uploads')
      void loadAnalytics(range)
    } catch (err) {
      setFeedback({ kind: 'error', text: err instanceof Error ? err.message : 'Échec du téléversement.' })
    }
  }

  const deleteUpload = async (id: number) => {
    await apiJson(`/admin/uploads/${id}`, { method: 'DELETE' })
    setUploads((prev) => prev.filter((u) => u.id !== id))
    void loadAnalytics(range)
  }

  if (authChecking) {
    return <PageSkeleton />
  }

  return (
    <main id="main-content" className="admin-dashboard">
      <div className="container">
        <header className="admin-dashboard__header">
          <div>
            <h1>Tableau de bord — Portfolio</h1>
            <p className="admin-dashboard__period">
              Période analysée : <strong>{RANGE_LABELS[range]}</strong>
            </p>
          </div>

          <div className="admin-dashboard__controls">
            <div className="admin-range" role="group" aria-label="Période">
              {(['7d', '30d', '90d'] as Range[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  className={`admin-range__btn${range === r ? ' admin-range__btn--active' : ''}`}
                  onClick={() => setRange(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            <button type="button" className="btn btn--secondary" onClick={handleLogout}>
              <LogOut size={16} aria-hidden="true" />
              <span>Déconnexion</span>
            </button>
          </div>
        </header>

        {/* Hierarchical KPI Row: 1 dominant hero card + 3 compact secondary cards */}
        <section className="kpi-grid" aria-label="Indicateurs clés">
          <article className="kpi-card kpi-card--primary">
            <div className="kpi-card__head">
              <span className="kpi-card__label">Messages reçus ({RANGE_LABELS[range]})</span>
              <Mail size={20} aria-hidden="true" />
            </div>
            <p className="kpi-card__hero-value tabular-nums">
              {analytics ? analytics.messagesInRange : '—'}
            </p>
            <p className="kpi-card__sub tabular-nums">
              {analytics ? `${analytics.unreadMessages} non lus · ${analytics.totalMessages} au total (rétention 12 mois)` : 'Chargement…'}
            </p>
          </article>

          <div className="kpi-secondary-stack">
            <article className="kpi-card">
              <span className="kpi-card__label">Projets publiés</span>
              <p className="kpi-card__value tabular-nums">
                {analytics ? `${analytics.publishedProjects} / ${analytics.totalProjects}` : '—'}
              </p>
            </article>
            <article className="kpi-card">
              <span className="kpi-card__label">Compétences actives</span>
              <p className="kpi-card__value tabular-nums">
                {analytics ? analytics.publishedSkills : '—'}
              </p>
            </article>
            <article className="kpi-card">
              <span className="kpi-card__label">Certificats &amp; Médias</span>
              <p className="kpi-card__value tabular-nums">
                {analytics ? `${analytics.publishedCertificates} · ${analytics.totalUploads}` : '—'}
              </p>
            </article>
          </div>
        </section>

        {feedback && (
          <div role="status" className={`status-banner status-banner--${feedback.kind} admin-feedback`}>
            {feedback.text}
          </div>
        )}

        {/* Section Tabs */}
        <nav className="admin-tabs" aria-label="Sections d'administration">
          <button type="button" className={`admin-tabs__btn${tab === 'messages' ? ' admin-tabs__btn--active' : ''}`} onClick={() => setTab('messages')}>
            <Mail size={16} aria-hidden="true" /> <span>Messages</span>
          </button>
          <button type="button" className={`admin-tabs__btn${tab === 'projects' ? ' admin-tabs__btn--active' : ''}`} onClick={() => setTab('projects')}>
            <FolderKanban size={16} aria-hidden="true" /> <span>Projets</span>
          </button>
          <button type="button" className={`admin-tabs__btn${tab === 'skills' ? ' admin-tabs__btn--active' : ''}`} onClick={() => setTab('skills')}>
            <Wrench size={16} aria-hidden="true" /> <span>Compétences</span>
          </button>
          <button type="button" className={`admin-tabs__btn${tab === 'certificates' ? ' admin-tabs__btn--active' : ''}`} onClick={() => setTab('certificates')}>
            <Award size={16} aria-hidden="true" /> <span>Certificats</span>
          </button>
          <button type="button" className={`admin-tabs__btn${tab === 'uploads' ? ' admin-tabs__btn--active' : ''}`} onClick={() => setTab('uploads')}>
            <ImagePlus size={16} aria-hidden="true" /> <span>Médias</span>
          </button>
        </nav>

        {/* TAB: MESSAGES */}
        {tab === 'messages' && (
          <section className="admin-panel">
            <h2>Messages de contact</h2>
            {messages.length === 0 ? (
              <p className="admin-empty">Aucun message enregistré pour le moment.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Expéditeur</th>
                      <th>Message</th>
                      <th>Statut</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.map((m) => (
                      <tr key={m.id}>
                        <td>
                          <strong>{m.name}</strong>
                          <div className="admin-table__muted mono">{m.email}</div>
                          {m.company && <div className="admin-table__muted">{m.company}</div>}
                        </td>
                        <td className="admin-table__msg">{m.message}</td>
                        <td>
                          <span className={`badge badge--${m.status}`}>{m.status}</span>
                        </td>
                        <td className="mono">{new Date(m.created_at).toLocaleDateString('fr-FR')}</td>
                        <td className="admin-table__actions">
                          {m.status !== 'read' && (
                            <button type="button" className="btn btn--ghost" onClick={() => updateMessageStatus(m.id, 'read')}>
                              Lu
                            </button>
                          )}
                          <button type="button" className="btn btn--danger" onClick={() => deleteMessage(m.id)} aria-label="Supprimer">
                            <Trash2 size={15} aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* TAB: PROJECTS */}
        {tab === 'projects' && (
          <section className="admin-panel">
            <h2>Gestion des projets</h2>
            <form className="admin-inline-form" onSubmit={createProject}>
              <input className="field-input" placeholder="slug-projet" value={projSlug} onChange={(e) => setProjSlug(e.target.value)} required />
              <input className="field-input" placeholder="Titre du projet" value={projTitle} onChange={(e) => setProjTitle(e.target.value)} required />
              <select className="field-select" value={projCategory} onChange={(e) => setProjCategory(e.target.value as AdminProject['category'])}>
                <option value="fullstack">Full-Stack</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="ecommerce">E-Commerce</option>
                <option value="design">Design</option>
              </select>
              <input className="field-input" placeholder="Stack (React, Node.js, MySQL)" value={projStack} onChange={(e) => setProjStack(e.target.value)} required />
              <input className="field-input admin-inline-form--wide" placeholder="Résumé concis (min. 10 caractères)" value={projSummary} onChange={(e) => setProjSummary(e.target.value)} required />
              <button type="submit" className="btn btn--primary">
                <Plus size={16} aria-hidden="true" /> <span>Ajouter</span>
              </button>
            </form>

            {projects.length === 0 ? (
              <p className="admin-empty">Aucun projet dans MySQL (les valeurs par défaut restent affichées).</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Slug</th>
                      <th>Titre</th>
                      <th>Catégorie</th>
                      <th>Période</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((p) => (
                      <tr key={p.id}>
                        <td className="mono">{p.slug}</td>
                        <td>{p.title_fr}</td>
                        <td>{p.category}</td>
                        <td className="mono">{p.period}</td>
                        <td>
                          <button type="button" className="btn btn--danger" onClick={() => deleteProject(p.id)} aria-label="Supprimer">
                            <Trash2 size={15} aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* TAB: SKILLS */}
        {tab === 'skills' && (
          <section className="admin-panel">
            <h2>Gestion des compétences</h2>
            <form className="admin-inline-form" onSubmit={createSkill}>
              <input className="field-input" placeholder="Nom (ex: TypeScript)" value={skillName} onChange={(e) => setSkillName(e.target.value)} required />
              <select className="field-select" value={skillCat} onChange={(e) => setSkillCat(e.target.value as AdminSkill['category'])}>
                <option value="frontend">Frontend</option>
                <option value="backend">Backend</option>
                <option value="devops">Cloud &amp; DevOps</option>
                <option value="design">Design</option>
                <option value="methodologies">Méthodologies</option>
              </select>
              <input className="field-input mono" type="number" min={5} max={100} step={5} value={skillPct} onChange={(e) => setSkillPct(Number(e.target.value))} required />
              <button type="submit" className="btn btn--primary">
                <Plus size={16} aria-hidden="true" /> <span>Ajouter</span>
              </button>
            </form>

            {skills.length === 0 ? (
              <p className="admin-empty">Aucune compétence dans MySQL.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Compétence</th>
                      <th>Catégorie</th>
                      <th>Niveau</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {skills.map((s) => (
                      <tr key={s.id}>
                        <td>{s.name}</td>
                        <td>{s.category}</td>
                        <td className="mono">{s.proficiency}%</td>
                        <td>
                          <button type="button" className="btn btn--danger" onClick={() => deleteSkill(s.id)} aria-label="Supprimer">
                            <Trash2 size={15} aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* TAB: CERTIFICATES */}
        {tab === 'certificates' && (
          <section className="admin-panel">
            <h2>Gestion des certificats</h2>
            <form className="admin-inline-form" onSubmit={createCertificate}>
              <input className="field-input" placeholder="Titre du certificat" value={certTitle} onChange={(e) => setCertTitle(e.target.value)} required />
              <input className="field-input" placeholder="Organisme (ex: META)" value={certIssuer} onChange={(e) => setCertIssuer(e.target.value)} required />
              <select className="field-select" value={certCat} onChange={(e) => setCertCat(e.target.value as AdminCertificate['category'])}>
                <option value="web">Web</option>
                <option value="cloud">Cloud</option>
                <option value="design">Design</option>
                <option value="maintenance">Maintenance</option>
              </select>
              <input className="field-input mono" type="date" value={certDate} onChange={(e) => setCertDate(e.target.value)} required />
              <button type="submit" className="btn btn--primary">
                <Plus size={16} aria-hidden="true" /> <span>Ajouter</span>
              </button>
            </form>

            {certificates.length === 0 ? (
              <p className="admin-empty">Aucun certificat dans MySQL.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Titre</th>
                      <th>Organisme</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {certificates.map((c) => (
                      <tr key={c.id}>
                        <td>{c.title}</td>
                        <td>{c.issuer}</td>
                        <td className="mono">{c.date_obtained}</td>
                        <td>
                          <button type="button" className="btn btn--danger" onClick={() => deleteCertificate(c.id)} aria-label="Supprimer">
                            <Trash2 size={15} aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* TAB: UPLOADS */}
        {tab === 'uploads' && (
          <section className="admin-panel">
            <div className="admin-uploads-head">
              <div>
                <h2>Téléversement sécurisé d&apos;images</h2>
                <p className="admin-table__muted">PNG, JPEG, WebP · 2 Mo max · Vérification serveur par Magic Bytes</p>
              </div>
              <label className="btn btn--primary admin-upload-label">
                <ImagePlus size={16} aria-hidden="true" />
                <span>Choisir une image</span>
                <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={handleUpload} />
              </label>
            </div>

            {uploads.length === 0 ? (
              <p className="admin-empty">Aucune image téléversée.</p>
            ) : (
              <div className="admin-uploads-grid">
                {uploads.map((u) => (
                  <article key={u.id} className="upload-card">
                    <img src={apiUrl(u.url)} alt={u.original_name} loading="lazy" />
                    <div className="upload-card__body">
                      <p className="upload-card__name">{u.original_name}</p>
                      <p className="admin-table__muted mono">{Math.round(u.size_bytes / 1024)} Ko</p>
                      <div className="upload-card__actions">
                        <button
                          type="button"
                          className="btn btn--secondary"
                          onClick={() => {
                            void navigator.clipboard.writeText(u.url)
                            setCopiedId(u.id)
                            window.setTimeout(() => setCopiedId(null), 2000)
                          }}
                        >
                          {copiedId === u.id ? <Check size={14} /> : <Copy size={14} />}
                          <span>{copiedId === u.id ? 'Copié' : 'URL'}</span>
                        </button>
                        <button type="button" className="btn btn--danger" onClick={() => deleteUpload(u.id)} aria-label="Supprimer">
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  )
}
