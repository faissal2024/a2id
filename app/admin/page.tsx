import { AdminView } from "@/components/admin-view"
import { SiteHeader } from "@/components/site-header"

export default function AdminPage() {
  return (
    <main className="flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <AdminView />
    </main>
  )
}

