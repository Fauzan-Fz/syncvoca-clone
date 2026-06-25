import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { foundationChecks } from '@/data/product-flow'

import { LandingContainer } from './landing-container'
import { LandingSection } from './landing-section'
import { LandingSectionHeading } from './landing-section-heading'

export function LandingProofRail() {
  return (
    <>
      {/* Bold typography statement */}
      <LandingSection tone="card" divided="bottom" bleed>
        <LandingContainer>
          <p className="max-w-3xl text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
            Satu platform untuk{' '}
            <span className="text-secondary">simulasi, monitoring, dan validasi</span>
            {' '}— built for{' '}
            <span className="text-secondary">inklusi nyata</span>.
          </p>
        </LandingContainer>
      </LandingSection>

      {/* Wrapped system-chip rail — no native scrollbar, no arrow triggers.
          Items flow as premium badge tags centered within the viewport. */}
      <LandingSection tone="muted" spacing="tight" divided="top" bleed>
        <LandingContainer>
          <div
            role="list"
            aria-label="Teknologi dan fitur fondasi"
            className="flex flex-wrap justify-center gap-2.5"
          >
            {foundationChecks.map((check, i) => (
              <div
                key={check}
                role="listitem"
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 shadow-sm"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-secondary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-foreground">{check}</span>
              </div>
            ))}
          </div>
        </LandingContainer>
      </LandingSection>

      {/* Final CTA band */}
      <LandingSection bleed spacing="tight">
        <LandingContainer className="flex flex-col items-center gap-6 text-center">
          <LandingSectionHeading
            eyebrow="Siap untuk Sprint 1"
            title="Coba portal demo sekarang."
            align="center"
          />
          <Button asChild size="lg">
            <Link to="/portal">
              Buka Dashboard
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </LandingContainer>
      </LandingSection>
    </>
  )
}
