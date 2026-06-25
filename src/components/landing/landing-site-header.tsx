import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { BrandMark } from '@/components/brand-mark'
import { Button } from '@/components/ui/button'
import { LandingContainer } from './landing-container'

export function LandingSiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
      <LandingContainer className="flex h-16 items-center justify-between">
        <BrandMark />
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          <a className="hover:text-foreground" href="#workflow">
            Workflow
          </a>
          <a className="hover:text-foreground" href="#role">
            Role
          </a>
          <a className="hover:text-foreground" href="#sprint">
            Portal
          </a>
        </nav>
        <Button asChild size="sm">
          <Link to="/portal">
            Buka Dashboard
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </LandingContainer>
    </header>
  )
}
