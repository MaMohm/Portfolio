import type { ComponentType } from 'react'
import { Cloud, CodeXml, Server, type LucideProps } from 'lucide-react'
import './_skills.scss'

// "Circuit": three boards side by side (no tabs: the recruiter sees everything at once).
// Each board = a neon chip in the middle, its tools around it, joined by circuit traces with
// light pulses running along them.
// Up to 6 tools per stack: slots l1–l3 (left) and r1–r3 (right), see _skills.scss.
// Trace paths are drawn in a 400 × 300 box; the chip spans x 160–240, y 110–190.

interface Stack {
  id: string
  label: string
  chip: string // text on the chip
  icon: ComponentType<LucideProps>
  tools: string[] // max 6
}

const STACKS: Stack[] = [
  {
    id: 'front',
    label: 'Front-end',
    chip: 'Front',
    icon: CodeXml,
    tools: ['React', 'Angular', 'TypeScript', 'SCSS', 'React Native', 'Figma'],
  },
  {
    id: 'back',
    label: 'Back-end',
    chip: 'Back',
    icon: Server,
    tools: ['Node.js', 'MySQL', 'PHP / Symfony', 'WordPress', 'Stripe'],
  },
  {
    id: 'deploy',
    label: 'Déploiement',
    chip: 'Deploy',
    icon: Cloud,
    tools: ['Docker', 'Linux', 'Cloudflare', 'Git / GitHub'],
  },
]

// filled in this order so both sides stay balanced
const SLOTS = ['l1', 'r1', 'l2', 'r2', 'l3', 'r3'] as const
type Slot = (typeof SLOTS)[number]

const TRACES: Record<Slot, { d: string; joints: [number, number][] }> = {
  l1: { d: 'M160 128 H146 L128 60 H115', joints: [[146, 128], [128, 60]] },
  l2: { d: 'M160 150 H140 L132 158 H118 L110 150', joints: [[140, 150], [132, 158], [118, 158]] },
  l3: { d: 'M160 172 H146 L128 240 H115', joints: [[146, 172], [128, 240]] },
  r1: { d: 'M240 128 H254 L272 60 H285', joints: [[254, 128], [272, 60]] },
  r2: { d: 'M240 150 H260 L268 158 H282 L290 150', joints: [[260, 150], [268, 158], [282, 158]] },
  r3: { d: 'M240 172 H254 L272 240 H285', joints: [[254, 172], [272, 240]] },
}

function Board({ stack, index }: Readonly<{ stack: Stack; index: number }>) {
  const Icon = stack.icon
  const used = SLOTS.slice(0, stack.tools.length)

  return (
    <li className={`sk_card is-${stack.id}`}>
      <h3 className="sk_card-title">
        <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span> {stack.label}
      </h3>
      <div className="sk_board">
        <svg className="sk_traces" viewBox="0 0 400 300" aria-hidden="true">
          {used.map((slot) => (
            <g key={slot} className={`sk_trace is-${slot}`}>
              <path className="sk_wire" d={TRACES[slot].d} pathLength={100} />
              <path className="sk_pulse" d={TRACES[slot].d} pathLength={100} />
              {TRACES[slot].joints.map(([x, y]) => (
                <circle key={`${x}-${y}`} className="sk_joint" cx={x} cy={y} r={2.5} />
              ))}
            </g>
          ))}
        </svg>

        <div className="sk_chip" aria-hidden="true">
          <Icon size={26} strokeWidth={2.2} />
          <span>{stack.chip}</span>
        </div>

        <ul className="sk_tools" aria-label={`${stack.label} : outils`}>
          {stack.tools.map((tool, i) => (
            <li key={tool} className={`sk_tool is-${SLOTS[i]}`}>
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export function Skills() {
  return (
    <section id="skills" className="sk" aria-labelledby="sk-title">
      <div className="sk_inner">
        <p className="sk_eyebrow">
          <span aria-hidden="true">{'//'}</span> 04 — Compétences
        </p>
        <h2 id="sk-title" className="sk_title">
          Compétences<span className="sk_dot">.</span>
        </h2>
        <p className="sk_lead">Mes outils, reliés à ce que je construis.</p>

        <ul className="sk_grid">
          {STACKS.map((stack, i) => (
            <Board key={stack.id} stack={stack} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
