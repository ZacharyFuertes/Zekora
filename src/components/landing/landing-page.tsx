import { Hero } from "@/components/landing/hero"
import { Navbar } from "@/components/landing/navbar"
import { ProductPillars } from "@/components/landing/product-pillars"
import { CoreModules } from "@/components/landing/core-modules"
import { DashboardPreview } from "@/components/landing/dashboard-preview"
import { HowItWorks } from "@/components/landing/how-it-works"
import { FinalCTA } from "@/components/landing/final-cta"
import { Footer } from "@/components/landing/footer"
import { SectionHeading } from "@/components/landing/section-heading"
import { ButtonLink } from "@/components/ui/button"

export function LandingPage() {
  return (
    <div className="zekora-landing min-h-screen">
      {/* 6.1 Sticky top navigation */}
      <Navbar />

      {/* 6.2 Hero — The Vault Entrance */}
      <section
        id="hero"
        className="relative pt-20 pb-12 md:pt-24 pb-20 relative overflow-x-hidden"
      >
        <Hero />
      </section>

      {/* 6.3 Proof strip — capability highlights */}
      <section
        id="proof"
        className="py-6 relative overflow-hidden max-w-7xl mx-auto px-6"
      >
        <div
          className="relative bg-[var(--landing-surface)] border-t-4 border-[var(--landing-purple)] shadow-lg shadow-[var(--landing-purple)/20] pt-8"
        >
          <div className="relative max-w-2xl mx-auto px-6 pb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div
                className="flex flex-col items-start gap-2 border-r border-[var(--landing-border)] border-t border-b border-e py-2"
              >
                <span className="text-[var(--landing-purple)] text-2xl font-bold">MULTI-DRIVE</span>
                <span className="text-[var(--landing-muted)] text-xs font-pixel uppercase tracking-wider">one workspace across connected Google Drive accounts</span>
              </div>
              <div
                className="flex flex-col items-start gap-2 border-r border-[var(--landing-border)] border-t border-b border-e py-2"
              >
                <span className="text-[var(--landing-purple)] text-2xl font-bold">ACTIVITY HISTORY</span>
                <span className="text-[var(--landing-muted)] text-xs font-pixel uppercase tracking-wider">activity events recorded for vault actions</span>
              </div>
              <div
                className="flex flex-col items-start gap-2 border-t border-b border-e py-2"
              >
                <span className="text-[var(--landing-purple)] text-2xl font-bold">VAULT-AWARE AI</span>
                <span className="text-[var(--landing-muted)] text-xs font-pixel uppercase tracking-wider">assistant answers using available vault context</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6.4 Core Modules */}
      <section
        id="modules"
        className="py-16 md:py-24 bg-[var(--landing-bg)]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            headingId="modules"
            eyebrow="CORE MODULES"
            title="ONE VAULT. EVERY DRIVE. NO BLIND SPOTS."
            description=""
          />
          <CoreModules />
        </div>
      </section>

      {/* 6.5 Dashboard preview — Inside the Vault */}
      <section
        id="preview"
        className="py-16 md:py-24 bg-[var(--landing-bg-deep)]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <DashboardPreview />
        </div>
      </section>

      {/* 6.6 How It Works */}
      <section
        id="how-it-works"
        className="py-12 md:py-20 bg-[var(--landing-bg)]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <HowItWorks />
        </div>
      </section>

      {/* 6.7 Final CTA — Enter the Vault */}
      <FinalCTA />

      {/* 6.8 Footer */}
      <Footer />
    </div>
  )
}