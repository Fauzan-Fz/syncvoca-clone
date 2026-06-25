import {
  Award,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Eye,
  Gamepad2,
  ShieldCheck,
  Users,
} from 'lucide-react'
import type { ComponentType, SVGProps, ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { workflowSteps } from '@/data/product-flow'

import { LandingContainer } from './landing-container'
import { LandingSection } from './landing-section'
import { LandingSectionHeading } from './landing-section-heading'

interface StepDetail {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  accent: string
  /** Per-stage differentiated body — each stage renders a different surface. */
  body: ReactNode
}

const stepDetails: StepDetail[] = [
  {
    // 01 Inisiasi — accessibility-preference checklist
    icon: Eye,
    accent: 'text-primary',
    body: (
      <ul className="mt-2.5 space-y-1.5">
        {['High contrast', 'Large text', 'Audio guide', 'Simple layout'].map((pref) => (
          <li key={pref} className="flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            {pref}
          </li>
        ))}
      </ul>
    ),
  },
  {
    // 02 Evaluasi — competency score bars
    icon: Gamepad2,
    accent: 'text-secondary',
    body: (
      <div className="mt-2.5 space-y-2">
        {[
          { label: 'Kognitif', value: 82 },
          { label: 'Motorik', value: 68 },
          { label: 'Resiliensi', value: 75 },
        ].map((bar) => (
          <div key={bar.label}>
            <div className="mb-0.5 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{bar.label}</span>
              <span className="font-medium tabular-nums text-foreground">{bar.value}</span>
            </div>
            <Progress value={bar.value} className="h-1.5" />
          </div>
        ))}
      </div>
    ),
  },
  {
    // 03 Sinkronisasi — guru → parent directional flow glyph
    icon: Users,
    accent: 'text-primary',
    body: (
      <div className="mt-2.5 flex items-center gap-3">
        <div className="flex flex-col items-center rounded-lg bg-muted/60 px-3 py-2 text-center">
          <Users className="mb-1 size-4 text-primary" aria-hidden="true" />
          <span className="text-[11px] font-medium text-muted-foreground">Guru</span>
        </div>
        <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <div className="flex flex-col items-center rounded-lg bg-muted/60 px-3 py-2 text-center">
          <Eye className="mb-1 size-4 text-secondary" aria-hidden="true" />
          <span className="text-[11px] font-medium text-muted-foreground">Orang Tua</span>
        </div>
      </div>
    ),
  },
  {
    // 04 Validasi — DUDI seal stamp
    icon: ShieldCheck,
    accent: 'text-secondary',
    body: (
      <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-border bg-success/5 px-3 py-2">
        <Award className="size-4 shrink-0 text-success" aria-hidden="true" />
        <div>
          <p className="text-xs font-semibold text-foreground">Industry Validation Seal</p>
          <p className="text-[11px] leading-3.5 text-muted-foreground">
            Diberikan DUDI setelah review
          </p>
        </div>
      </div>
    ),
  },
  {
    // 05 Outcome — portfolio → vacancy bridge
    icon: Briefcase,
    accent: 'text-primary',
    body: (
      <div className="mt-2.5 flex items-center gap-2.5">
        <div className="rounded-lg border border-border px-3 py-2 text-center">
          <p className="text-xs font-semibold text-foreground">Portofolio</p>
          <p className="text-[11px] text-muted-foreground">3 skill</p>
        </div>
        <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <div className="rounded-lg border border-border px-3 py-2 text-center">
          <p className="text-xs font-semibold text-foreground">Lowongan</p>
          <p className="text-[11px] text-muted-foreground">inklusif</p>
        </div>
      </div>
    ),
  },
]

export function LandingWorkflow() {
  return (
    <LandingSection id="workflow" tone="muted" divided="both" bleed>
      <LandingContainer>
        <LandingSectionHeading
          eyebrow="Workflow Produk"
          title="Alur MVP tetap mengikuti proposal."
        />

        {/* Balanced 5-stage row on md+; vertical numbered timeline on mobile.
            Per-stage differentiated anatomy is preserved — every card shows a
            different surface, so this is NOT a generic 3-up icon grid. */}
        <ol className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-5">
          {workflowSteps.map((step, i) => {
            const detail = stepDetails[i]!
            const Icon = detail.icon

            return (
              <li
                key={step.title}
                className="border-b border-border pb-3 last:border-b-0 last:pb-0 md:border-b-0 md:pb-0"
              >
                <Card className="group relative h-full overflow-hidden transition-colors hover:border-secondary shadow-none">
                  <CardContent className="flex h-full flex-col p-5">
                    {/* Number + icon row */}
                    <div className="flex items-center gap-2.5">
                      <Badge variant="subtle" className="font-mono text-xs tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </Badge>
                      <Icon className={`size-4 ${detail.accent}`} aria-hidden="true" />
                    </div>

                    <h3 className="mt-3 text-base font-semibold leading-none text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-5 text-muted-foreground">
                      {step.summary}
                    </p>

                    {/* Per-stage differentiated anatomy */}
                    {detail.body}
                  </CardContent>

                  {/* Decorative ghost numeral */}
                  <span
                    className={`pointer-events-none absolute -bottom-4 -right-4 text-[6rem] font-black leading-none opacity-[0.04] ${detail.accent}`}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                </Card>
              </li>
            )
          })}
        </ol>
      </LandingContainer>
    </LandingSection>
  )
}
