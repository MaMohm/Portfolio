import type { SkillRecord } from '@data/portfolio'
import { Reveal } from '@components/Reveal/Reveal'
import './_skills.scss'

interface SkillsProps {
  skills: SkillRecord[]
}

const TRANSVERSAL_SKILLS = [
  'Support IT N1/N2 & Diagnostic Matériel/Logiciel',
  'Architecture WebPerf, SEO & Accessibilité RGAA',
  'Sécurité Applicative, CSP & Conformité RGPD',
  'Méthodologies Agile / Scrum & Travail en Équipe',
  'Veille Technologique & Apprentissage Autonome',
]

function quantizeStep(value: number): number {
  return Math.max(5, Math.min(100, Math.round(value / 5) * 5))
}

export function Skills({ skills }: SkillsProps) {
  const technicalList = skills.slice(0, 7)
  const progressBars = skills.slice(0, 8)

  return (
    <section id="skills" className="mes_competences">
      <div className="container">
        <Reveal direction="up" className="section-header">
          <h2 className="section_title">Mes compétences en développement</h2>
          <p>
            Stack Full-Stack utilisée au quotidien : frontend, backend, SQL, cloud/DevOps et
            méthodologies agiles.
          </p>
        </Reveal>

        <div className="grid">
          <Reveal direction="up" className="grid_item">
            <h3 className="section_subtitle">Compétences Techniques</h3>
            <ul className="skills">
              {technicalList.map((skill) => (
                <li key={skill.id}>
                  <h4>{skill.name}</h4>
                </li>
              ))}
            </ul>

            <h3 className="section_subtitle">Compétences Transversales</h3>
            <ul className="skills">
              {TRANSVERSAL_SKILLS.map((label) => (
                <li key={label}>
                  <h4>{label}</h4>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="grid_item">
            <h3 className="section_subtitle">Progression Technique</h3>
            {progressBars.map((skill, idx) => {
              const step = quantizeStep(skill.proficiency)
              return (
                <Reveal key={skill.id} direction="up" delayIndex={idx} className="progressbar">
                  <div
                    className={`bar bar--${step}`}
                    role="progressbar"
                    aria-label={skill.name}
                    aria-valuenow={skill.proficiency}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span>{skill.name}</span>
                    <span className="mono">{skill.proficiency}%</span>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
