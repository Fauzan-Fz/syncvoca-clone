import { useRegisterSW } from 'virtual:pwa-register/react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function PWAToast() {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW()

  if (!needRefresh) return null

  return (
    <div
      className="fixed bottom-4 right-4 z-50 w-full max-w-sm"
      role="status"
      aria-live="polite"
    >
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">
            Versi terbaru tersedia
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-3">
          <p className="flex-1 text-sm text-muted-foreground">
            Perbarui untuk mendapatkan fitur terbaru.
          </p>
          <Button size="sm" onClick={() => updateServiceWorker(true)}>
            Perbarui
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
