import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Lock, ShieldCheck, Sparkles } from 'lucide-react'

/**
 * Hero right-pane widget — shows the literal DUDI readiness read-model.
 * Demonstrates the privacy guardrail as a visible product feature:
 * DUDI sees readiness index + skill tags + support tags,
 * while medical/disability details are explicitly locked.
 */

const demoSkills = [
  'Problem Solving',
  'Komunikasi Digital',
  'Ketelitian Data',
] as const

const demoTags = [
  'Screen-reader ready',
  'High-contrast mode',
] as const

export function HeroReadModel() {
  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-5">
        {/* Header row */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Tampilan DUDI</p>
            <h2 className="mt-0.5 text-base font-semibold">Readiness Index</h2>
          </div>
          <ShieldCheck className="size-7 shrink-0 text-success" aria-hidden="true" />
        </div>

        {/* Readiness score bar */}
        <div>
          <div className="mb-1.5 flex items-baseline justify-between">
            <span className="text-sm font-semibold tabular-nums text-foreground">87 <span className="text-xs font-normal text-muted-foreground">/ 100</span></span>
            <span className="flex items-center gap-1 text-xs font-medium text-success">
              <Sparkles className="size-3" aria-hidden="true" />
              Siap Validasi
            </span>
          </div>
          <Progress value={87} />
        </div>

        {/* Skills */}
        <div>
          <p className="mb-1.5 text-xs font-medium text-muted-foreground">Kompetensi</p>
          <div className="flex flex-wrap gap-1.5">
            {demoSkills.map((skill) => (
              <Badge key={skill} variant="subtle" className="text-xs font-normal">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Support tags */}
        <div>
          <p className="mb-1.5 text-xs font-medium text-muted-foreground">Dukungan Aksesibilitas</p>
          <div className="flex flex-wrap gap-1.5">
            {demoTags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs font-normal text-secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Privacy guardrail — visible locked row */}
        <div className="flex items-center gap-2.5 rounded-lg border border-border bg-muted/40 px-3.5 py-2.5">
          <Lock className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <p className="text-xs leading-4 text-muted-foreground">
            Data medis &amp; detail disabilitas <span className="font-semibold text-foreground">tidak terlihat</span> oleh DUDI.
          </p>
        </div>

        {/* SR-only full description */}
        <p className="sr-only">
          Contoh read-model kandidat: skor kesiapan 87 dari 100, kompetensi
          Problem Solving, Komunikasi Digital, dan Ketelitian Data, dukungan
          screen-reader dan high-contrast mode. Data medis dan detail
          disabilitas dijamin tersembunyi dari DUDI.
        </p>
      </CardContent>
    </Card>
  )
}
