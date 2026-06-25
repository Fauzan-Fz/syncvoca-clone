import { LandingHero } from '@/components/landing/landing-hero'
import { LandingFooter } from '@/components/landing/landing-footer'
import { LandingFeatures } from '@/components/landing/landing-features'
import { LandingRoleShowcase } from '@/components/landing/landing-role-showcase'
import { LandingProofRail } from '@/components/landing/landing-proof-rail'
import { LandingSiteHeader } from '@/components/landing/landing-site-header'
import { LandingWorkflow } from '@/components/landing/landing-workflow'

export function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <LandingSiteHeader />
      <LandingHero />
      <LandingWorkflow />
      <LandingFeatures />
      <LandingRoleShowcase />
      <LandingProofRail />
      <LandingFooter />
    </main>
  )
}
