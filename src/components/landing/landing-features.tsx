import { LandingContainer } from './landing-container'
import { LandingSection } from './landing-section'
import { LandingSectionHeading } from './landing-section-heading'

interface Capability {
  term: string
  description: string
  /** Grid placement: span overrides create the asymmetric bento. */
  className: string
}

/**
 * Capabilities as a definition list, not a 3-up icon-card row.
 * Visual interest comes from cell-size variance, not decoration.
 */
const capabilities: Capability[] = [
  {
    term: 'PWA-first',
    description:
      'Offline-ready, installable, dan ringan untuk bandwidth rendah — siswa bisa akses dari mana saja.',
    className: 'md:col-span-3 md:row-span-2',
  },
  {
    term: 'Privacy-first',
    description:
      'DUDI hanya melihat read-model ringkasan. Data medis tidak pernah terekspos.',
    className: 'md:col-span-2',
  },
  {
    term: 'Objective scoring',
    description:
      'Skor kompetensi dari simulasi terukur, tanpa bias subyektif asesor.',
    className: 'md:col-span-2',
  },
  {
    term: 'Role-based portals',
    description: 'Siswa, guru, orang tua, DUDI, admin — lima portal, satu aplikasi.',
    className: 'md:col-span-2',
  },
  {
    term: '5-stage vocational flow',
    description: 'Inisiasi → Evaluasi → Sinkronisasi → Validasi → Outcome.',
    className: 'md:col-span-2',
  },
  {
    term: 'Inclusive job bridge',
    description:
      'Portofolio digital objektif menghubungkan kandidat siap ke lowongan kerja inklusif DUDI.',
    className: 'md:col-span-3',
  },
]

export function LandingFeatures() {
  return (
    <LandingSection id="features" bleed>
      <LandingContainer>
        <LandingSectionHeading
          eyebrow="Kapabilitas Platform"
          title="Dibangun untuk inklusi nyata, bukan sekadar pemasaran."
          description="Enam prinsip teknis yang menahan SyncVoca Journey tetap dapat diandalkan."
        />

        <dl className="mt-8 grid auto-rows-fr gap-3 md:grid-cols-7">
          {capabilities.map((cap) => (
            <div
              key={cap.term}
              className={`group flex flex-col justify-start rounded-lg border border-border bg-card p-5 transition-colors hover:border-secondary ${cap.className}`}
            >
              <dt className="text-base font-semibold text-foreground">{cap.term}</dt>
              <dd className="mt-1.5 text-sm leading-5 text-muted-foreground">
                {cap.description}
              </dd>
            </div>
          ))}
        </dl>
      </LandingContainer>
    </LandingSection>
  )
}
