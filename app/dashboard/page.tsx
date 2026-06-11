import { DashboardView } from "@/components/dashboard-view"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function DashboardPage() {
  return (
    <main className="flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <div className="flex-1">
        <DashboardView />
      </div>
      <SiteFooter />
    </main>
  )
}
