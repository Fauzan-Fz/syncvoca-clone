import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

import { LandingContainer } from './landing-container'
import { LandingSection } from './landing-section'
import { HeroReadModel } from './hero-read-model'

const stackChips = ['Node / Express', 'Prisma', 'SQLite', 'PWA'] as const

export function LandingHero() {
  return (
    <LandingSection bleed>
      <LandingContainer>
        <div className="grid items-center gap-10 py-12 lg:py-16 lg:grid-cols-12 lg:gap-12">
          {/* Left — 7 cols, editorial headline */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <Badge variant="success" className="w-fit text-xs">
              PWA-first MVP · v0.1
            </Badge>

            {/* Page title — compliant: 28–30px (text-3xl) */}
            <h1 className="mt-5 max-w-3xl text-[28px] font-semibold leading-tight text-foreground lg:text-[30px]">
              Ekosistem vokasi{' '}
              <span className="text-secondary">inklusi</span> untuk portofolio
              kerja siswa disabilitas.
            </h1>

            {/* Horizontal rule — replaces any gradient accent */}
            <hr className="mt-5 max-w-xs border-border" />

            {/* Lede — 2-line max, 16px */}
            <p className="mt-4 max-w-2xl text-base leading-6 text-muted-foreground">
              SyncVoca Journey menghubungkan simulasi karier, monitoring guru,
              ringkasan orang tua, talent pool DUDI, dan validasi industri dalam
              satu web app.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/portal">
                  Masuk Portal Demo
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/talent-pool">
                  Talent Pool DUDI
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            {/* Inline meta row — stack chips */}
            <div className="mt-8 flex flex-wrap gap-2">
              {stackChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Right — 5 cols, DUDI readiness read-model */}
          <div className="lg:col-span-5">
            <HeroReadModel />
          </div>
        </div>
      </LandingContainer>
    </LandingSection>
  )
}
