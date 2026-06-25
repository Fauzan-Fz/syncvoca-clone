import { useState, useCallback, useRef, type KeyboardEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { RoleIcon } from '@/components/role-icon'
import type { RoleId } from '@/types/roles'
import { roleSummaries } from '@/data/product-flow'

import { LandingContainer } from './landing-container'
import { LandingSection } from './landing-section'
import { LandingSectionHeading } from './landing-section-heading'

const roleNameToId: Record<string, RoleId> = {
  Siswa: 'siswa',
  Guru: 'guru',
  'Orang tua': 'orang-tua',
  DUDI: 'dudi',
  Admin: 'admin',
}

const roleRoutes: Record<string, string> = {
  Siswa: '/dashboard/siswa',
  Guru: '/dashboard/guru',
  'Orang tua': '/dashboard/ortu',
  DUDI: '/dashboard/dudi',
  Admin: '/admin/data-master',
}

const roleMetrics: Record<string, { label: string; value: number }[]> = {
  Siswa: [
    { label: 'Simulasi selesai', value: 75 },
    { label: 'Badge kompetensi', value: 60 },
    { label: 'Portofolio lengkap', value: 40 },
  ],
  Guru: [
    { label: 'Siswa aktif', value: 100 },
    { label: 'Catatan ditulis', value: 85 },
    { label: 'Indikator terisi', value: 70 },
  ],
  'Orang tua': [
    { label: 'Ringkasan dibaca', value: 90 },
    { label: 'Rekomendasi diterima', value: 65 },
  ],
  DUDI: [
    { label: 'Kandidat ditinjau', value: 80 },
    { label: 'Lowongan aktif', value: 55 },
    { label: 'Validasi diberikan', value: 45 },
  ],
  Admin: [
    { label: 'User terdaftar', value: 100 },
    { label: 'Data master lengkap', value: 90 },
    { label: 'Modul aktif', value: 100 },
  ],
}

export function LandingRoleShowcase() {
  const [active, setActive] = useState<string>(roleSummaries[0]!.role)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const roles: string[] = roleSummaries.map((r) => r.role)

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      const idx = roles.indexOf(active)
      const target =
        e.key === 'ArrowRight' ? (idx + 1) % roles.length
        : e.key === 'ArrowLeft' ? (idx - 1 + roles.length) % roles.length
        : e.key === 'Home' ? 0
        : e.key === 'End' ? roles.length - 1
        : -1

      if (target < 0) return
      e.preventDefault()
      setActive(roles[target]!)
      tabRefs.current[target]?.focus()
    },
    [active, roles],
  )

  const current = roleSummaries.find((r) => r.role === active)!
  const metrics = roleMetrics[active] ?? []

  return (
    <LandingSection id="role" bleed>
      <LandingContainer>
        <LandingSectionHeading
          eyebrow="Role-Based Dashboard"
          title="Satu aplikasi, lima portal."
          description="Portal demo mengarahkan pengguna ke dashboard sesuai role."
        />

        {/* Segmented control */}
        <div
          role="tablist"
          aria-label="Pilih role dashboard"
          onKeyDown={handleKeyDown}
          className="mt-8 flex gap-1 rounded-lg border border-border bg-muted/50 p-1"
        >
          {roles.map((role, i) => (
            <button
              key={role}
              ref={(el) => { tabRefs.current[i] = el }}
              role="tab"
              aria-selected={active === role}
              tabIndex={active === role ? 0 : -1}
              onClick={() => setActive(role)}
              className={`
                flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium transition-colors
                ${active === role
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <RoleIcon role={roleNameToId[role] ?? 'siswa'} className="size-4" />
              <span className="hidden sm:inline">{role}</span>
            </button>
          ))}
        </div>

        {/* Single swap panel */}
        <Card className="mt-6 shadow-none">
          <CardContent className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <Badge variant="subtle" className="mb-2">
                  {current.metric}
                </Badge>
                <h3 className="text-xl font-semibold">{current.role}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{current.focus}</p>

                <div className="mt-5 space-y-3">
                  {metrics.map((m) => (
                    <div key={m.label}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="font-medium">{m.label}</span>
                        <span className="tabular-nums text-muted-foreground">{m.value}%</span>
                      </div>
                      <Progress value={m.value} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-4">
              <Button asChild variant="outline" size="sm">
                <Link to={roleRoutes[active] ?? '/'}>
                  Buka dashboard {current.role}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </LandingContainer>
    </LandingSection>
  )
}
