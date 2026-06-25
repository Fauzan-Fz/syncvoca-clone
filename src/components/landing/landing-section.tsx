import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

const toneClasses = {
  default: 'bg-background',
  muted: 'bg-muted/50',
  card: 'bg-card',
} as const

const spacingClasses = {
  tight: 'py-8 lg:py-10',
  default: 'py-12 lg:py-16',
} as const

type Tone = keyof typeof toneClasses
type Spacing = keyof typeof spacingClasses

interface LandingSectionProps {
  children: ReactNode
  tone?: Tone
  spacing?: Spacing
  /** Horizontal chrome — true applies the canonical landing padding string. */
  bleed?: boolean
  /** Draw a top and/or bottom hairline border. */
  divided?: 'top' | 'bottom' | 'both' | 'none'
  className?: string
  id?: string
}

const dividedClasses: Record<NonNullable<LandingSectionProps['divided']>, string> = {
  top: 'border-t border-border',
  bottom: 'border-b border-border',
  both: 'border-y border-border',
  none: '',
}

export function LandingSection({
  children,
  tone = 'default',
  spacing = 'default',
  bleed = false,
  divided = 'none',
  className,
  id,
}: LandingSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        toneClasses[tone],
        spacingClasses[spacing],
        bleed && 'px-4 sm:px-6 lg:px-8',
        dividedClasses[divided],
        className,
      )}
    >
      {children}
    </section>
  )
}
