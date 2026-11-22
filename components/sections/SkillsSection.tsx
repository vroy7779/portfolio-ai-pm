'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { SquareTerminal } from 'lucide-react'
import {
  siClaude,
  siCursor,
  siFigma,
  siFramer,
  siGithub,
  siJira,
  siMaze,
  siMiro,
  siNotion,
  siStorybook,
  siVercel,
  type SimpleIcon,
} from 'simple-icons'
import e from '@/components/e/eui.module.css'
import s from './Skills.module.css'

interface Tool {
  name: string
  /** Official mark; without one, `terminal` shows a glyph, otherwise initials. */
  icon?: SimpleIcon
  terminal?: boolean
  initials?: string
}

interface Part {
  title: string
  description: string
  skills: string[]
  tools: Tool[]
}

const PARTS: Part[] = [
  {
    title: 'Product Strategy, Management and Design',
    description: 'Frame the problem, set the metrics, own the roadmap, then design it end to end',
    skills: [
      'Roadmapping & prioritization',
      'PRDs, outcome metrics & KPIs',
      'Information architecture & journey mapping',
      'Interaction design & prototyping',
    ],
    tools: [
      { name: 'Notion', icon: siNotion },
      { name: 'Jira', icon: siJira },
      { name: 'Miro', icon: siMiro },
      { name: 'Figma', icon: siFigma },
      { name: 'Framer', icon: siFramer },
    ],
  },
  {
    title: 'AI-Native Building',
    description: 'Ideas become working software, fast',
    skills: ['AI-native IDEs', 'Prototype to production', 'Solo 0-to-1 shipping'],
    tools: [
      { name: 'Claude Code', icon: siClaude },
      { name: 'Cursor', icon: siCursor },
      { name: 'GitHub', icon: siGithub },
      { name: 'Vercel', icon: siVercel },
    ],
  },
  {
    title: 'Agentic AI & Workflows',
    description: 'Decide what AI does alone and where people stay in the loop',
    skills: ['Agentic workflow design', 'Prompt & context engineering', 'Human-in-the-loop'],
    tools: [
      { name: 'Claude', icon: siClaude },
      { name: 'Cursor', icon: siCursor },
      { name: 'Codex', terminal: true },
    ],
  },
  {
    title: 'Design Systems',
    description: 'Tokens and components that keep teams consistent, shipped as production-ready UI',
    skills: ['Token-driven UI', 'Component specs', 'Production-ready UI components in code', 'Data visualization'],
    tools: [
      { name: 'Storybook', icon: siStorybook },
      { name: 'Figma', icon: siFigma },
      { name: 'Claude Code', icon: siClaude },
      { name: 'Notion', icon: siNotion },
    ],
  },
  {
    title: 'Research & Validation',
    description: 'Every decision tested with real users',
    skills: ['User interviews', 'Usability & A/B testing', 'Behavioral analysis'],
    tools: [
      { name: 'Maze', icon: siMaze },
      { name: 'UserTesting', initials: 'UT' },
      { name: 'Miro', icon: siMiro },
    ],
  },
]

/** Where each part sits around the circle: right of it, under it, or left of it. */
const SIDE: Array<'r1' | 'r2' | 'bottom' | 'l2' | 'l1'> = ['r1', 'r2', 'bottom', 'l2', 'l1']

/** Arc geometry in the 600-unit dial, clockwise from twelve. `hot` is the thick arc shown while a part is active. */
const SEGS = [
  { hit: 'M313.5 42.35A258 258 0 0 1 540.86 207.54', hot: 'M320.24 42.8A258 258 0 0 1 538.36 201.27', head: 'M544.31 199.79L540.86 207.54L533.11 204.09', cx: 451.65, cy: 91.27 },
  { hit: 'M549.21 233.22A258 258 0 0 1 462.36 500.5', hot: 'M550.87 239.77A258 258 0 0 1 467.56 496.18', head: 'M470.80 501.39L462.36 500.5L463.25 492.06', cx: 545.37, cy: 379.73 },
  { hit: 'M440.52 516.38A258 258 0 0 1 159.48 516.38', hot: 'M434.8 519.98A258 258 0 0 1 165.2 519.98', head: 'M161.24 524.68L159.48 516.38L167.78 514.62', cx: 300, cy: 558 },
  { hit: 'M137.64 500.5A258 258 0 0 1 50.79 233.22', hot: 'M132.44 496.18A258 258 0 0 1 49.13 239.77', head: 'M43.44 237.46L50.79 233.22L55.03 240.57', cx: 54.63, cy: 379.73 },
  { hit: 'M59.14 207.54A258 258 0 0 1 286.5 42.35', hot: 'M61.64 201.27A258 258 0 0 1 279.76 42.8', head: 'M280.19 36.67L286.5 42.35L280.82 48.66', cx: 148.35, cy: 91.27 },
]

/**
 * The ribbon's own hues, one per part, in loop order: violet, pink, orange, amber, periwinkle.
 * `c` colours lines and shapes (at least 3:1 on white); `ct` is the deeper tone for small text and filled discs (at least 4.5:1).
 */
const HUES = [
  { c: '#7E5DFF', ct: '#5B3FE0' },
  { c: '#E8399A', ct: '#C21F7A' },
  { c: '#F0592A', ct: '#C2410C' },
  { c: '#D17B00', ct: '#9A5B00' },
  { c: '#5B73FF', ct: '#3A4FD6' },
]
const hue = (i: number, d?: string) => ({ '--c': HUES[i].c, '--ct': HUES[i].ct, ...(d ? { '--d': d } : {}) }) as CSSProperties

const pad = (n: number) => String(n).padStart(2, '0')
const delay = (i: number) => `${120 + i * 300}ms`

function ToolMark({ tool }: { tool: Tool }) {
  const style = tool.icon ? ({ '--brand': `#${tool.icon.hex}` } as CSSProperties) : undefined
  if (tool.icon) {
    return (
      <span className={s.mark} style={style} aria-hidden>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d={tool.icon.path} />
        </svg>
      </span>
    )
  }
  if (tool.terminal) {
    return (
      <span className={s.mark} aria-hidden>
        <SquareTerminal size={14} strokeWidth={1.7} />
      </span>
    )
  }
  return (
    <span className={`${s.mark} ${s.markText}`} aria-hidden>
      {tool.initials}
    </span>
  )
}

interface Lead {
  n: number
  d: string
  ex: number
  ey: number
}

/**
 * Skills, from the approved option C: one circle in five segments. Each part sits beside its segment with its
 * name, line and tools; hovering or focusing a part (or its segment) shows that part's skills in the centre.
 * With no hover (touch) or on small screens, the skills are shown inline instead.
 */
export function SkillsSection() {
  const sec = useRef<HTMLElement>(null)
  const dia = useRef<HTMLDivElement>(null)
  const discs = useRef<Array<SVGCircleElement | null>>([])
  const nums = useRef<Array<HTMLSpanElement | null>>([])
  const blks = useRef<Array<HTMLElement | null>>([])

  const [inView, setInView] = useState(false)
  const [wide, setWide] = useState(false)
  const [resting, setResting] = useState<number | null>(null)
  const [pinned, setPinned] = useState<number | null>(null)
  const [preview, setPreview] = useState<number | null>(null)
  const [leads, setLeads] = useState<Array<Lead & { d_path: string }>>([])

  // Hover only exists on a wide, hover-capable screen.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px) and (hover: hover)')
    const on = () => setWide(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // The loop draws once as the section arrives; at rest the centre shows part 01 so it is never empty.
  useEffect(() => {
    const el = sec.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      setResting(0)
      return
    }
    let timer: ReturnType<typeof setTimeout> | undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          timer = setTimeout(() => setResting(0), reduce ? 0 : 1500)
          io.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (timer) clearTimeout(timer)
    }
  }, [])

  // Leader lines: from each numeral out to the column edge, then to the part's number.
  const drawLeads = useCallback(() => {
    const root = dia.current
    if (!root || !wide) {
      setLeads([])
      return
    }
    const W = root.getBoundingClientRect()
    const next: Array<Lead & { d_path: string }> = []
    for (let i = 0; i < PARTS.length; i++) {
      const disc = discs.current[i]?.getBoundingClientRect()
      const num = nums.current[i]?.getBoundingClientRect()
      const blk = blks.current[i]?.getBoundingClientRect()
      if (!disc || !num || !blk) continue
      const cx = disc.left + disc.width / 2 - W.left
      const cy = disc.top + disc.height / 2 - W.top
      const r = disc.width / 2
      const ny = num.top + num.height / 2 - W.top
      const side = SIDE[i]
      let ex: number
      let path: string
      if (side === 'bottom') {
        ex = num.left - W.left - 8
        path = `M${cx} ${cy + r}V${ny}H${ex}`
      } else if (side === 'l1' || side === 'l2') {
        const edge = blk.right - W.left
        ex = num.right - W.left + 8
        path = `M${cx - r} ${cy}H${edge}V${ny}H${ex}`
      } else {
        const edge = blk.left - W.left
        ex = num.left - W.left - 8
        path = `M${cx + r} ${cy}H${edge}V${ny}H${ex}`
      }
      next.push({ n: i, d: delay(i), ex, ey: ny, d_path: path })
    }
    setLeads(next)
  }, [wide])

  useLayoutEffect(() => {
    drawLeads()
    const root = dia.current
    if (!root) return
    const ro = 'ResizeObserver' in window ? new ResizeObserver(drawLeads) : null
    ro?.observe(root)
    document.fonts?.ready.then(drawLeads)
    return () => ro?.disconnect()
  }, [drawLeads])

  const active = wide ? (preview ?? pinned ?? resting) : null
  const togglePin = (i: number) => setPinned((p) => (p === i ? null : i))

  return (
    <section
      id="skills"
      ref={sec}
      className={s.sec}
      aria-labelledby="skills-title"
      data-in={inView}
      data-any={active !== null}
    >
      <div className={e.guides} />
      <div className={`${e.container} ${s.layer}`}>
        <header className={s.head}>
          <p className={s.label}>Skills</p>
          <h2 className={s.title} id="skills-title">
            Strategy, design and building. One loop.
          </h2>
        </header>

        <div className={s.dia} ref={dia}>
          <svg className={s.leads} aria-hidden focusable="false">
            {leads.map((l) => (
              <g key={l.n}>
                {[false, true].map((hot) => (
                  <g key={String(hot)}>
                    <path
                      d={l.d_path}
                      className={hot ? `${s.lead} ${s.leadHot}` : s.lead}
                      data-on={hot ? active === l.n : undefined}
                      style={hue(l.n, l.d)}
                    />
                    <circle
                      cx={l.ex}
                      cy={l.ey}
                      r={2.5}
                      className={hot ? `${s.leadEnd} ${s.leadEndHot}` : s.leadEnd}
                      data-on={hot ? active === l.n : undefined}
                      style={hue(l.n, l.d)}
                    />
                  </g>
                ))}
              </g>
            ))}
          </svg>

          <div className={s.dial}>
            <div className={s.box}>
              <svg className={s.svg} viewBox="0 0 600 600" aria-hidden focusable="false">
                <circle className={s.track} cx={300} cy={300} r={258} />
                <circle className={s.inner} cx={300} cy={300} r={224} />
                {SEGS.map((g, i) => (
                  <g key={i} className={s.seg} data-on={active === i} style={hue(i, delay(i))}>
                    <path
                      className={s.hit}
                      d={g.hit}
                      onPointerEnter={() => setPreview(i)}
                      onPointerLeave={() => setPreview(null)}
                      onClick={() => togglePin(i)}
                    />
                    <path className={s.arc} pathLength={1} d={g.hit} />
                    <path className={s.hot} d={g.hot} />
                    <path className={s.arrow} d={g.head} />
                    <g className={s.num}>
                      <circle
                        className={s.disc}
                        ref={(el) => {
                          discs.current[i] = el
                        }}
                        cx={g.cx}
                        cy={g.cy}
                        r={21}
                      />
                      <text className={s.numText} x={g.cx} y={g.cy} textAnchor="middle" dominantBaseline="central">
                        {pad(i + 1)}
                      </text>
                    </g>
                  </g>
                ))}
              </svg>
              <div className={s.pnls} aria-hidden>
                {PARTS.map((part, i) => (
                  <div key={part.title} className={s.pnl} data-on={active === i} style={hue(i)}>
                    <p className={s.pnlLabel}>
                      <span className={s.pnlN}>{pad(i + 1)}</span>Skills
                    </p>
                    <ul className={s.pnlList}>
                      {part.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {PARTS.map((part, i) => (
            <article
              key={part.title}
              ref={(el) => {
                blks.current[i] = el
              }}
              className={`${s.blk} ${s[SIDE[i]]}`}
              data-on={active === i}
              aria-labelledby={`skill-${i}-t`}
              style={hue(i, delay(i))}
              onPointerEnter={() => setPreview(i)}
              onPointerLeave={() => setPreview(null)}
            >
              <p className={s.blkNum}>
                <span
                  ref={(el) => {
                    nums.current[i] = el
                  }}
                >
                  {pad(i + 1)}
                </span>
              </p>
              <h3 className={s.name} id={`skill-${i}-t`}>
                <button
                  type="button"
                  className={s.btn}
                  aria-pressed={pinned === i}
                  aria-describedby={`skill-${i}-s`}
                  onFocus={() => setPreview(i)}
                  onBlur={() => setPreview(null)}
                  onClick={() => togglePin(i)}
                >
                  {part.title}
                </button>
              </h3>
              <p className={s.line}>{part.description}</p>
              <ul className={s.tools} aria-label="Tools">
                {part.tools.map((tool) => (
                  <li key={tool.name} className={s.tool}>
                    <ToolMark tool={tool} />
                    <span className={s.toolName}>{tool.name}</span>
                  </li>
                ))}
              </ul>
              <div className={s.skillsBlock} id={`skill-${i}-s`}>
                <p className={s.skillsLabel}>Skills</p>
                <ul className={s.skills}>
                  {part.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
