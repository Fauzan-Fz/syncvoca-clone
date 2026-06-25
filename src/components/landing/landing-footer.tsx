import { BriefcaseBusiness, ChartNoAxesCombined } from 'lucide-react'

import { BrandMark } from '@/components/brand-mark'
import { LandingContainer } from './landing-container'

export function LandingFooter() {
  return (
    <footer className="border-t border-border px-4 py-8 sm:px-6 lg:px-8">
      <LandingContainer className="flex flex-col gap-3 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <BrandMark />
        <div className="flex items-center gap-2">
          <ChartNoAxesCombined className="size-4" aria-hidden="true" />
          <span>MVP fokus pada simulasi, data kompetensi, dan portofolio.</span>
        </div>
        <div className="flex items-center gap-2">
          <BriefcaseBusiness className="size-4" aria-hidden="true" />
          <span>DUDI-ready, PWA-first.</span>
        </div>
      </LandingContainer>
    </footer>
  )
}
