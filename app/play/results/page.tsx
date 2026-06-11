import { ResultsView } from "@/components/play/results-view"
import { SiteHeader } from "@/components/site-header"
import { Suspense } from "react"

export default function ResultsPage() {
  return (
    <main className="flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <Suspense fallback={null}>
        <ResultsView />
      </Suspense>
    </main>
  )
}
