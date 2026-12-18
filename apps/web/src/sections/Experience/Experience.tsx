import { EXPERIENCES } from '@data/portfolio'
import { Reveal } from '@components/Reveal/Reveal'
import './_experience.scss'

export function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <Reveal direction="up" className="section-header">
          <h2 className="section_title">Parcours Professionnel</h2>
          <p>
            Développement Full-Stack SaaS en production, support IT N1/N2 et gestion de bases de
            données.
          </p>
        </Reveal>

        <ol className="experience_list">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal
              key={exp.id}
              as="li"
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delayIndex={idx}
              className="experience_card"
            >
              <div className="experience_header">
                <span className="experience_period mono">{exp.period.fr}</span>
                <span className="experience_org">
                  {exp.organization} · {exp.location.fr}
                </span>
              </div>
              <h3>{exp.role.fr}</h3>
              <p>{exp.summary.fr}</p>
              <ul className="experience_tags">
                {exp.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
