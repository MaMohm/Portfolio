import { useEffect, useState } from 'react'
import {
  DEFAULT_CERTIFICATES,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
  type CertificateRecord,
  type ProjectRecord,
  type SkillRecord,
} from '@data/portfolio'
import { apiJson } from '@services/apiClient'
import { Hero } from '@sections/Hero/Hero'
import { About } from '@sections/About/About'
import { Services } from '@sections/Services/Services'
import { Experience } from '@sections/Experience/Experience'
import { Skills } from '@sections/Skills/Skills'
import { Portfolio } from '@sections/Portfolio/Portfolio'
import { Contact } from '@sections/Contact/Contact'

interface PortfolioApiPayload {
  projects: ProjectRecord[]
  skills: SkillRecord[]
  certificates: CertificateRecord[]
}

export function Home() {
  const [projects, setProjects] = useState<ProjectRecord[]>(DEFAULT_PROJECTS)
  const [skills, setSkills] = useState<SkillRecord[]>(DEFAULT_SKILLS)
  const [certificates, setCertificates] = useState<CertificateRecord[]>(DEFAULT_CERTIFICATES)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    apiJson<PortfolioApiPayload>('/api/portfolio', { method: 'GET' })
      .then((data) => {
        if (!active) return
        if (data.projects?.length) setProjects(data.projects)
        if (data.skills?.length) setSkills(data.skills)
        if (data.certificates?.length) setCertificates(data.certificates)
      })
      .catch(() => {
        // Fallback silently to bundled defaults when API is unreachable
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <main id="main-content">
      <Hero />
      <About />
      <Services />
      <Experience />
      <Skills skills={skills} />
      <Portfolio projects={projects} certificates={certificates} loading={loading} />
      <Contact />
    </main>
  )
}
