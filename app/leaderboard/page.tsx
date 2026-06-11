import { LeaderboardView } from "@/components/leaderboard-view"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function LeaderboardPage() {
  return (
    <main className="flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <div className="flex-1">
        <LeaderboardView />
      </div>
      <SiteFooter />
    </main>
  )
}
