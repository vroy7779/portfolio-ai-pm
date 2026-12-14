'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ImageWithFallback } from '@/components/figma/ImageWithFallback'
import { FadeUp } from '@/components/motion/FadeUp'
import { RiseText } from '@/components/motion/RiseText'
import { CaseStudyFooter, CaseStudyHeader, Chapter, CountUp } from '@/components/case-study/parts'
import { IQVIAArchitecture } from '@/components/case-study/IQVIAArchitecture'
import iqviaImage from '@/assets/iqvia-card.webp'

const CHAPTERS = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'The challenge' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'products', label: 'Products' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'oversight', label: 'Oversight' },
  { id: 'models', label: 'Models' },
  { id: 'experience', label: 'Experience' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'impact', label: 'Impact' },
]

const STATS = [
  { value: 43, suffix: '%', label: 'Increase in user activity' },
  { value: 87, suffix: '%', label: 'Reduction in onboarding drop-off' },
  { value: 4, suffix: '', label: 'Specialised agents implemented and deployed' },
]

const CHALLENGES = [
  'Identifying valuable AI opportunities across four distinct products.',
  'Translating operational requirements into specialised agent workflows.',
  'Establishing appropriate autonomy and human approval mechanisms.',
  'Integrating AI capabilities with existing product functionality and technical architecture.',
  'Balancing model performance, latency and inference costs.',
  'Maintaining a consistent and usable experience across the suite.',
]

const DISCOVERY = [
  { title: 'Stakeholder discovery', text: 'Business objectives, operational challenges and expectations.' },
  { title: 'Requirement analysis', text: 'Requirements, documents and workflow inputs, including unstructured information.' },
  { title: 'Problem framing', text: 'The underlying user and operational problem behind a feature request.' },
  { title: 'Workflow definition', text: 'Structured workflows, user journeys and functional expectations.' },
  { title: 'Product specifications', text: 'Actionable requirements, acceptance criteria and solution considerations.' },
  { title: 'Cross-functional alignment', text: 'Feasibility and implementation with product, UX and engineering.' },
]

const PRODUCTS = [
  { title: 'Clinical Trials', text: 'An agentic experience supporting clinical trial-related workflows and helping users interact with complex research and operational information.' },
  { title: 'Forecasting', text: 'An AI-powered experience supporting forecasting workflows, helping users interpret information and work with forecasting-related activities.' },
  { title: 'Payments', text: 'An agentic experience supporting payment-related workflows and operational processes.' },
  { title: 'Patient Monitoring', text: 'An AI-powered experience supporting patient monitoring workflows and helping users interact with relevant patient information.' },
]

const ARCHITECTURE = [
  'Product-specific agent responsibilities.',
  'Shared conversational interaction patterns.',
  'Contextual access to relevant product information.',
  'Agent orchestration and workflow coordination.',
  'Human review and approval.',
  'Consistent feedback and interaction behaviour.',
]

const OVERSIGHT = [
  'Agent responsibilities and task boundaries.',
  'Contextual interactions.',
  'Human-in-the-loop review.',
  'Clear presentation of AI-generated outputs.',
  'Appropriate handling of uncertainty and failures.',
  'Integration with existing product workflows.',
]

const CRITERIA = ['Response consistency across different inputs.', 'Response latency.', 'Inference costs.']

const EXPERIENCE = [
  'Consistent interaction patterns across all four products.',
  'Clear separation between product functionality and AI assistance.',
  'Context-aware conversational experiences.',
  'Understandable agent outputs and feedback.',
  'Human oversight within relevant workflows.',
  'Usability across complex enterprise environments.',
]

const OWNERSHIP = [
  'Product discovery and problem framing.',
  'AI product strategy and use-case definition.',
  'Product requirements and prioritisation.',
  'Four-product agentic workflow definition.',
  'Information architecture and UX strategy.',
  'Agent responsibilities and human-in-the-loop design.',
  'Technical architecture and implementation decisions with engineering.',
  'LLM evaluation and inference-cost optimisation.',
  'Cross-functional product delivery and validation.',
]

const OUTCOMES = [
  '43% increase in user activity, indicating stronger engagement across the suite.',
  '87% reduction in onboarding drop-off, reflecting significant improvement in the onboarding experience.',
  'Lower AI inference costs through model evaluation and the adoption of Claude Haiku for the evaluated workflow.',
]

function Lead({ children }: { children: string }) {
  return (
    <FadeUp>
      <p className="font-display tracking-display-md text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.15] text-[var(--ink)] max-w-[30ch]">
        {children}
      </p>
    </FadeUp>
  )
}

function Text({ children }: { children: React.ReactNode }) {
  return (
    <FadeUp delay={0.1}>
      <p className="mt-6 text-base text-[var(--text-muted)] leading-relaxed max-w-[62ch]">{children}</p>
    </FadeUp>
  )
}

function Points({ items }: { items: string[] }) {
  return (
    <FadeUp delay={0.1}>
      <ul className="mt-10 grid md:grid-cols-2 gap-x-12 border-t border-[var(--line-strong)]">
        {items.map((item) => (
          <li key={item} className="py-5 border-b border-[var(--line)] text-[15px] text-[var(--ink)] leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </FadeUp>
  )
}

export function IQVIACaseStudy() {
  return (
    <>
      <CaseStudyHeader company="IQVIA" chapters={CHAPTERS} />

      <main id="main">
        <section id="overview" className="pt-32 md:pt-40 bg-[var(--bg)]">
          <div className="max-w-[1480px] mx-auto px-5 md:px-8 lg:px-10">
            <div className="grid lg:grid-cols-12 gap-x-12 gap-y-14 items-center">
              <div className="lg:col-span-6">
                <p className="font-mono text-xs text-[var(--text-faint)]">Case study 03 · IQVIA · Healthcare & clinical research</p>
                <h1 className="font-display tracking-display-lg text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.04] text-[var(--ink)] mt-6">
                  <RiseText onMount delay={0.1}>
                    Building an agentic AI product suite
                  </RiseText>
                </h1>
                <FadeUp delay={0.2}>
                  <p className="text-lg text-[var(--text-muted)] leading-relaxed mt-8 max-w-[52ch]">
                    IQVIA’s product ecosystem spans four healthcare and clinical research domains: Clinical Trials,
                    Forecasting, Payments and Patient Monitoring. The objective was to introduce agentic AI across all
                    four through specialised agents, while keeping the reliability, transparency and human oversight that
                    enterprise healthcare requires.
                  </p>
                  <p className="text-base text-[var(--text-muted)] leading-relaxed mt-4 max-w-[58ch]">
                    I owned product discovery, AI use-case definition, product requirements, agentic workflow design, UX
                    direction and technical architecture decisions in collaboration with engineering.
                  </p>
                </FadeUp>
                <FadeUp delay={0.3}>
                  <dl className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-6 border-t border-[var(--line-strong)] pt-6 max-w-[620px]">
                    {[
                      ['Role', 'Agentic AI Product Consultant'],
                      ['Timeline', '2023 – 2026'],
                      ['Product', 'A four-product agentic AI suite'],
                      ['Focus', 'Product management, agentic AI, technical architecture, enterprise UX'],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-xs text-[var(--text-faint)] mb-1">{k}</dt>
                        <dd className="text-[15px] text-[var(--ink)]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </FadeUp>
              </div>

              <div className="lg:col-span-6 lg:pl-10">
                <FadeUp delay={0.2}>
                  <ImageWithFallback
                    src={iqviaImage}
                    alt="IQVIA Connected Intelligence"
                    className="block w-full h-auto rounded-[12px]"
                  />
                </FadeUp>
              </div>
            </div>

            <dl className="mt-20 md:mt-28 grid grid-cols-1 sm:grid-cols-3 border-t border-[var(--line-strong)]">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={`py-6 pr-6 ${i > 0 ? 'sm:pl-6 sm:border-l sm:border-[var(--line)]' : ''}`}
                >
                  <dd className="font-display tracking-display-md text-5xl md:text-6xl text-[var(--ink)]">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                  <dt className="text-sm text-[var(--text-muted)] mt-3 leading-snug max-w-[24ch]">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Chapter id="challenge" index="01" title="The challenge">
          <Lead>AI across four products needed more than adding conversational interfaces</Lead>
          <Text>
            Each product addressed a different operational domain, with distinct users, data structures and workflows.
            The work was to identify where AI could meaningfully contribute, define agent responsibilities and integrate
            AI capabilities into existing product experiences.
          </Text>
          <Points items={CHALLENGES} />
        </Chapter>

        <Chapter id="strategy" index="02" title="Strategy and discovery">
          <Lead>Start with operational workflows and user needs, not with models or capabilities</Lead>
          <Text>
            The product strategy centred on four specialised agents, each aligned with the responsibilities and workflows
            of its respective product. The objective was to make AI an integrated product capability rather than a
            disconnected conversational layer.
          </Text>
          <FadeUp delay={0.15}>
            <div className="mt-12 border-t border-[var(--line-strong)] pt-8">
              <h3 className="font-display tracking-display-md text-xl text-[var(--ink)]">Enterprise client discovery</h3>
              <p className="mt-3 text-[15px] text-[var(--text-muted)] leading-relaxed max-w-[68ch]">
                I worked with pharmaceutical stakeholders, including Pfizer and Novartis, and turned their needs into
                product requirements for UX and engineering. I treated requests as problems to understand and validate,
                not features to implement.
              </p>
              <dl className="mt-6 grid md:grid-cols-2 gap-x-12 gap-y-4">
                {DISCOVERY.map((d) => (
                  <div key={d.title}>
                    <dt className="text-sm text-[var(--ink)]">{d.title}</dt>
                    <dd className="mt-1 text-[13px] text-[var(--text-muted)] leading-relaxed">{d.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeUp>
        </Chapter>

        <Chapter id="products" index="03" title="Four agentic products">
          <Text>
            Each product had its own specialised agent, designed around its operational context and implemented as part
            of the wider suite.
          </Text>
          <FadeUp delay={0.15}>
            <ul className="mt-10 border-t border-[var(--line-strong)]">
              {PRODUCTS.map((p, i) => (
                <li
                  key={p.title}
                  className="grid grid-cols-[auto_1fr] md:grid-cols-[64px_240px_1fr] gap-x-6 gap-y-1 py-6 border-b border-[var(--line)] items-baseline"
                >
                  <span className="font-mono text-xs text-[var(--text-faint)]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display tracking-display-md text-2xl text-[var(--ink)]">{p.title}</span>
                  <span className="col-span-2 md:col-span-1 text-[15px] text-[var(--text-muted)]">{p.text}</span>
                </li>
              ))}
            </ul>
          </FadeUp>
        </Chapter>

        <Chapter id="architecture" index="04" title="Product and information architecture">
          <Lead>Four specialised product areas, one consistent AI interaction model</Lead>
          <Text>
            The information architecture kept product-specific functionality clearly separate while sharing AI
            capabilities and interaction patterns across the ecosystem, so the four products kept their specialised
            workflows without becoming four disconnected AI experiences. The architecture considered:
          </Text>
          <Points items={ARCHITECTURE} />
          <FadeUp delay={0.15}>
            <IQVIAArchitecture />
          </FadeUp>
        </Chapter>

        <Chapter id="oversight" index="05" title="Agents and human oversight">
          <Lead>Agents with defined responsibilities, not unrestricted autonomous systems</Lead>
          <Text>
            A central product decision was how agents should behave within their workflows. I worked with engineering to
            define their responsibilities, interaction boundaries and oversight requirements, so users understand what an
            agent produced and keep control over consequential decisions. This included:
          </Text>
          <Points items={OVERSIGHT} />
        </Chapter>

        <Chapter id="models" index="06" title="Architecture and model evaluation">
          <Lead>Grok 4.5 against Claude Haiku: was a lower-cost model good enough?</Lead>
          <Text>
            My involvement extended into technical architecture and implementation decisions with engineering. One
            important area was model selection and inference-cost optimisation. The evaluation considered:
          </Text>
          <Points items={CRITERIA} />
          <Text>
            It showed that Claude Haiku could be used at a lower inference cost for the evaluated workflow. The principle
            it reinforced: model selection should balance capability, performance and operating economics rather than
            default to the most expensive model.
          </Text>
        </Chapter>

        <Chapter id="experience" index="07" title="Product experience">
          <Lead>Complex AI capabilities made accessible to enterprise users</Lead>
          <Text>
            I led the UX direction: making agent interactions understandable, keeping products consistent and integrating
            AI into existing operational workflows. My UX background helped AI capabilities become practical product
            experiences without adding unnecessary interaction complexity.
          </Text>
          <Points items={EXPERIENCE} />
        </Chapter>

        <Chapter id="delivery" index="08" title="Delivery and ownership">
          <Text>
            I worked across product, UX and engineering to translate the product direction into implemented solutions.
            All four specialised agents were implemented and deployed across the product suite. What I owned:
          </Text>
          <Points items={OWNERSHIP} />
        </Chapter>

        <Chapter id="impact" index="09" title="Business impact">
          <ul className="border-t border-[var(--line-strong)]">
            {OUTCOMES.map((o) => (
              <li key={o} className="py-5 border-b border-[var(--line)] text-[15px] text-[var(--ink)]">
                {o}
              </li>
            ))}
          </ul>

          <div className="mt-20">
            <p className="font-mono text-xs text-[var(--text-faint)] mb-6">Key takeaway</p>
            <Lead>The value of agentic AI comes from how well it is integrated into real product workflows</Lead>
            <Text>
              The objective was not four independent AI chatbots. It was specialised AI capabilities across four
              enterprise products, balancing operational usefulness, technical feasibility, model economics and user
              experience.
            </Text>
          </div>

          <FadeUp delay={0.1}>
            <Link
              href="/#projects"
              className="cursor-pointer group mt-20 inline-flex items-center gap-3 h-12 px-8 rounded-full bg-[var(--ink)] text-white text-sm transition-colors duration-200 hover:bg-[#3a3a3a]"
            >
              See more work
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </FadeUp>
        </Chapter>
      </main>

      <CaseStudyFooter />
    </>
  )
}
