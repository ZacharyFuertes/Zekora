import { Hero } from "@/components/landing/hero"
import { Navbar } from "@/components/landing/navbar"
import { CoreModules } from "@/components/landing/core-modules"
import { DashboardPreview } from "@/components/landing/dashboard-preview"
import { FinalCTA } from "@/components/landing/final-cta"
import { Footer } from "@/components/landing/footer"
import { SectionHeading } from "@/components/landing/section-heading"
import { Stats } from "@/components/landing/stats"
import { sectionCopy } from "@/data/landing"

export function LandingPage() {
  return (
    <div className="zekora-landing min-h-screen overflow-hidden">
      <Navbar />
      <main className="landing-showcase">
        <section id="hero" aria-labelledby="hero-heading">
          <Hero />
        </section>

        <div className="landing-stats-wrap">
          <Stats />
        </div>

        <section
          id="features"
          aria-labelledby="modules-heading"
          className="landing-section landing-modules"
        >
          <div className="landing-content">
            <SectionHeading
              headingId="modules-heading"
              eyebrow="CORE MODULES"
              title={sectionCopy.features.title}
              description={sectionCopy.features.description}
            />
            <CoreModules />
          </div>
        </section>

        <section
          id="dashboard"
          aria-label="Dashboard preview"
          className="landing-section landing-dashboard"
        >
          <div className="landing-content">
            <DashboardPreview />
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
