import type { Metadata } from 'next'
import { BupaCaseStudy } from '@/components/case-study/BupaCaseStudy'

export const metadata: Metadata = {
  title: 'Bupa Arabia: From call center to self-service | Vaibhav Roy',
  description:
    'Case study: Product Owner/Designer for the bilingual member web portal and app at Bupa Arabia. 35% more online conversions, 28% fewer support calls, 45% more health-service engagement.',
}

export default function BupaCaseStudyPage() {
  return <BupaCaseStudy />
}
