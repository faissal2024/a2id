import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/landing/hero"
import { HowItWorks } from "@/components/landing/how-it-works"
import { SubjectsShowcase } from "@/components/landing/subjects-showcase"
import { GameFeatures } from "@/components/landing/game-features"
import { BuiltByStudents } from "@/components/landing/built-by-students"
import { FinalCta } from "@/components/landing/final-cta"

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <SubjectsShowcase />
        <GameFeatures />
        <BuiltByStudents />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  )
}
