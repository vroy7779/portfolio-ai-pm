import type { Metadata } from 'next'
import { IQVIACaseStudy } from '@/components/case-study/IQVIACaseStudy'

export const metadata: Metadata = {
  title: 'IQVIA: Building an agentic AI product suite | Vaibhav Roy',
  description:
    'Case study: specialised AI agents across four IQVIA healthcare and clinical research products. 43% more user activity and 87% less onboarding drop-off.',
}

export default function IQVIACaseStudyPage() {
  return <IQVIACaseStudy />
}
