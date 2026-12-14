'use client'

import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import type { StaticImageData } from 'next/image'
import { useState } from 'react'
import Link from 'next/link'
import cienaImage from '@/assets/ciena-card.png'
import bupaImage from '@/assets/2ba33c085c98d8c0e6ba8d03d433fd4f6cea2c45.png'
import iqviaImage from '@/assets/iqvia-card.webp'
import greenwayHealthLogo from '@/assets/gw.png'
import { ImageWithFallback } from '@/components/figma/ImageWithFallback'
import { TiltCard } from '@/components/motion/TiltCard'
import { EASE } from '@/animations/easing'
import { RiseText } from '@/components/motion/RiseText'
import { FadeUp } from '@/components/motion/FadeUp'



type ProjectAction =
  | { type: 'page'; href: string }
  | { type: 'dropdown'; links: { label: string; url: string }[] }
  | { type: 'none' }

type ImageSrc = string | StaticImageData

interface FeaturedProject {
  title: string
  image: ImageSrc
  imagePosition?: 'left-top' | 'center'
  /** False when the image carries branding near its edges that the hover zoom would clip. */
  tiltParallax?: boolean
  technologies: string[]
  action: ProjectAction
  logo?: ImageSrc
}

const featuredProjects: FeaturedProject[] = [
  {
    title: 'Ciena — Agentic AI Network Planning',
    image: cienaImage,
    tiltParallax: false,
    technologies: ['B2B SaaS', 'Agentic AI', 'Human-in-the-loop', 'Telecommunication'],
    action: { type: 'page', href: '/work/ciena' }
  },
  {
    title: 'Bupa Arabia — Member Portal & Mobile App',
    image: bupaImage,
    technologies: ['Healthcare', 'B2C', 'Insurance', 'Web & Mobile'],
    action: { type: 'page', href: '/work/bupa' }
  },
  {
    title: 'IQVIA — Agentic AI Product Suite',
    image: iqviaImage,
    tiltParallax: false,
    technologies: ['Healthcare', 'Clinical Research', 'Agentic AI', 'Human-in-the-loop'],
    action: { type: 'page', href: '/work/iqvia' }
  },
  {
    title: 'Agentic AI EHR for Greenway Health',
    image: 'https://images.unsplash.com/photo-1666886573531-48d2e3c2b684?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    technologies: ['Healthcare', 'Agentic AI', 'EHR', 'Human-in-the-loop'],
    action: {
      type: 'dropdown',
      links: [
        {
          label: 'Design',
          url: 'https://www.figma.com/design/oIjXrPXpqFGf4mX38wuRt1/Design-Systems?node-id=348-58333&t=1zAWu8Fhw2s7sNtU-4'
        },
        { label: 'Prototype', url: 'https://horse-false-15368224.figma.site/' }
      ]
    },
    logo: greenwayHealthLogo
  }
]

const consultingWork = [
  {
    name: 'Verizon — 5G sales and rollout',
    text: 'Owned the product experience for consumer and business purchase journeys and the internal sales platforms. Discovery with customers set which flows were fixed first. 2020 – 2022',
  },
  {
    name: 'ADCB Simplify — Banking payments app, UAE',
    text: 'Sole product and design lead, balancing quick everyday payments against the confirmations a regulated bank has to show. 2021 – 2023',
  },
]

const earlierRoles = [
  {
    name: 'Cisco — Product Manager',
    text: 'Enterprise IoT applications for connected machines, connected roadways and IoT security: operator workflows, user scenarios and product requirements. 2019 – 2020',
  },
  {
    name: 'PayPal — Product Manager (UX)',
    text: 'Led product experience strategy for the PayPal Business redesign, restructuring navigation around three core user jobs. 2018 – 2019',
  },
  {
    name: 'UnitedHealth Group — BA / UX Engineer',
    text: 'Turned state policy into business rules and requirements for a child support application, then built its forms in React. 2018',
  },
  {
    name: 'Ford — Product Engineer (React)',
    text: 'Built FordPass features for connected-car owners in React Native and React. 2017 – 2018',
  },
]

// Longer write-ups of current work, shown behind a disclosure so the blocks stay quiet.
const CURRENT_WORK: Record<string, { heading: string; paragraphs: string[] }> = {
  'Agentic AI EHR for Greenway Health': {
    heading: 'AI-enabled EHR',
    paragraphs: [
      'The product captures doctor-patient conversations and turns them into follow-up work: medications, tests, procedures, records and messages to the patient. Clinicians review and approve all of it.',
      'In the patient app, the product question was where an AI agent actually helps with medication, diet and care-plan follow-up. Both apps went from concept to a tested prototype.',
    ],
  },
}

function CurrentWork({ title }: { title: string }) {
  const [open, setOpen] = useState(false)
  const note = CURRENT_WORK[title]
  if (!note) return null

  return (
    <div className="mt-8 border-t border-[var(--line-strong)] max-w-[52ch]">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="cursor-pointer group flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span>
          <span className="block text-xs text-[var(--text-faint)]">Current work</span>
          <span className="block text-[15px] text-[var(--ink)] mt-1">{note.heading}</span>
        </span>
        <span
          aria-hidden
          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[var(--line-strong)] transition-[transform,background-color,color] duration-300 group-hover:bg-[var(--ink)] group-hover:text-white ${
            open ? 'rotate-45' : ''
          }`}
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <div className="space-y-4 pb-5">
              {note.paragraphs.map((para) => (
                <p key={para.slice(0, 24)} className="text-[15px] text-[var(--text-muted)] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {!open && <div className="border-b border-[var(--line)]" />}
    </div>
  )
}

// Headline KPIs shown on a single line under a project's blurb, keyed by project title.
const KPIS: Record<string, string[]> = {
  'Ciena — Agentic AI Network Planning': [
    '85% faster network creation',
    '92% fewer errors & outages',
    'Satisfaction 4.8 → 8.7 / 10',
  ],
  'IQVIA — Agentic AI Product Suite': [
    '43% more user activity',
    '87% less onboarding drop-off',
    '4 specialised agents deployed',
  ],
  'Bupa Arabia — Member Portal & Mobile App': [
    '35% more online conversions',
    '28% fewer support calls',
    '45% more health-service engagement',
  ],
}

// One short, plain blurb per featured project (same order as `featuredProjects`).
const BLURBS = [
  'Owned the platform from its first version to an agentic AI product: discovery, agent autonomy and approvals, backlog and success measures',
  'Led the member web portal and app for one of Saudi Arabia’s largest health insurers, moving members from the call center to self-service',
  'Brought specialised AI agents to four products across clinical trials, forecasting, payments and patient monitoring, owning discovery, requirements, workflow design and architecture decisions with engineering',
  'Shaped an EHR where AI turns doctor-patient conversations into follow-up work, with clinicians approving all of it',
]

function ProjectBlock({ project, index, blurb }: { project: FeaturedProject; index: number; blurb: string }) {
  const flipped = index % 2 === 1
  const action = project.action

  return (
    <article className="grid lg:grid-cols-12 gap-x-12 gap-y-10 items-end py-16 md:py-28">
      <div className={`lg:col-span-4 ${flipped ? 'lg:col-start-9 lg:order-2' : 'lg:col-start-1'}`}>
        <FadeUp>
          <p className="font-mono text-xs text-[var(--text-faint)] mb-6">{String(index + 1).padStart(2, '0')}</p>
        </FadeUp>
        <h2 className="font-display tracking-display-md text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.08] text-[var(--ink)]">
          <RiseText>{project.title}</RiseText>
        </h2>
        <FadeUp delay={0.15}>
          <p className="text-base text-[var(--text-muted)] leading-relaxed mt-6 max-w-[44ch]">{blurb}</p>
          {KPIS[project.title] && (
            <ul className="mt-5 space-y-1 text-[13px] text-[var(--ink)]">
              {KPIS[project.title].map((kpi) => (
                <li key={kpi}>{kpi}</li>
              ))}
            </ul>
          )}
          <p className="text-xs text-[var(--text-faint)] mt-5">{project.technologies.join(' · ')}</p>

          {action.type === 'page' && (
            <Link
              href={action.href}
              className="cursor-pointer group mt-8 inline-flex items-center gap-2 h-12 px-8 rounded-full bg-[var(--ink)] text-white text-sm transition-colors duration-200 hover:bg-[#3a3a3a]"
            >
              See case study
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}

          {action.type === 'dropdown' && (
            <div className="mt-8 flex flex-wrap gap-3">
              {action.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer group inline-flex items-center gap-2 h-12 px-8 rounded-full border border-[var(--ink)] text-[var(--ink)] text-sm transition-colors duration-200 hover:bg-[var(--ink)] hover:text-white"
                >
                  {link.label}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ))}
            </div>
          )}
        </FadeUp>
        <FadeUp delay={0.2}>
          <CurrentWork title={project.title} />
        </FadeUp>
      </div>

      <div className={`lg:col-span-7 ${flipped ? 'lg:col-start-1 lg:order-1' : 'lg:col-start-6'}`}>
        <div className="relative">
          <FadeUp>
            <TiltCard className="aspect-[16/10]" parallax={project.tiltParallax !== false}>
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className={`w-full h-full object-cover ${
                  project.imagePosition === 'left-top' ? 'object-left-top' : 'object-center'
                }`}
              />
            </TiltCard>
          </FadeUp>
          {project.logo && (
            <div className="absolute bottom-0 left-0 bg-white px-6 py-4">
              <img
                src={typeof project.logo === 'string' ? project.logo : project.logo.src}
                alt={`${project.title} logo`}
                className="h-10 w-auto object-contain"
              />
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

function ArchiveList({ title, items }: { title: string; items: { name: string; text: string; href?: string; linkLabel?: string }[] }) {
  return (
    <div>
      <FadeUp>
        <h3 className="font-display text-3xl md:text-4xl text-[var(--ink)] mb-10">{title}</h3>
      </FadeUp>
      <ul className="border-t border-[var(--line-strong)]">
        {items.map((item) => {
          const inner = (
            <>
              <div className="min-w-0">
                <p className="text-lg text-[var(--ink)]">{item.name}</p>
                <p className="text-[15px] text-[var(--text-muted)] leading-relaxed mt-2 max-w-[52ch]">{item.text}</p>
              </div>
              {item.href && (
                <span className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-[var(--ink)] text-sm text-[var(--ink)] whitespace-nowrap transition-colors duration-200 group-hover:bg-[var(--ink)] group-hover:text-white">
                  {item.linkLabel ?? 'View'}
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              )}
            </>
          )
          const cls = 'group flex items-start justify-between gap-8 py-7 border-b border-[var(--line)]'
          return (
            <li key={item.name}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${cls} cursor-pointer`}>
                  {inner}
                </a>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="bg-[var(--bg)]">
      <div className="max-w-[1480px] mx-auto px-5 md:px-8 lg:px-10">
        <div className="pt-10 pb-2 border-t border-[var(--line-strong)]">
          <p className="font-mono text-xs text-[var(--text-faint)] pt-5">Selected product work</p>
        </div>

        <div>
          {featuredProjects.map((project, i) => (
            <ProjectBlock key={project.title} project={project} index={i} blurb={BLURBS[i] ?? ''} />
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-20 pt-16 md:pt-24 pb-24 md:pb-36 border-t border-[var(--line-strong)]">
          <ArchiveList title="More consulting work" items={consultingWork} />
          <ArchiveList title="Earlier roles" items={earlierRoles} />
        </div>
      </div>
    </section>
  )
}
