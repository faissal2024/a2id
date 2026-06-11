import { QuizGame } from "@/components/play/quiz-game"
import { SiteHeader } from "@/components/site-header"
import { Suspense } from "react"

export default function QuizPage() {
  return (
    <main className="flex min-h-dvh flex-col bg-background">
      <SiteHeader />
      <Suspense fallback={null}>
        <QuizGame />
      </Suspense>
    </main>
  )
}
