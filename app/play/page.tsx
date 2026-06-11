import { Suspense } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { PlayFlow } from "@/components/play/play-flow"

export default function PlayPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Suspense fallback={null}>
          <PlayFlow />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  )
}
