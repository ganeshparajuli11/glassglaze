import { Outlet } from 'react-router-dom'
import { CustomCursor } from '@/shared/components/custom-cursor'
import { RouteScrollTop } from '@/shared/components/route-scroll-top'
import { SiteFooter } from '@/shared/layout/site-footer'
import { SiteHeader } from '@/shared/layout/site-header'

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <RouteScrollTop />
      <CustomCursor />
      <SiteHeader />
      <main className="w-full flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
