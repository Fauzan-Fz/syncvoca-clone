import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface LandingContainerProps {
  children: ReactNode
  className?: string
}

export function LandingContainer({ children, className }: LandingContainerProps) {
  return (
    <div className={cn('mx-auto max-w-7xl px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  )
}
