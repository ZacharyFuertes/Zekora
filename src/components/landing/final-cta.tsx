import { ArrowRight, Play } from "lucide-react"
import { ButtonLink } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="py-12 md:py-24 bg-[var(--landing-bg-deep)] overflow-hidden"
    >
      <div className="max-w-2xl mx-auto px-6 relative">
        <div
          className="rounded-sm overflow-hidden bg-[var(--landing-surface)] border-4 border-[var(--landing-gold)] shadow-sm shadow-[var(--landing-purple)/20]"
        >
          <div className="px-6 py-8 relative">
            <h2 className="text-[var(--landing-text)] text-2xl md:text-3xl font-bold uppercase tracking-wider mb-3">
              READY TO ENTER ZEKORA?
            </h2>
            <p className="text-[var(--landing-muted)] text-base leading-relaxed mb-5">
              Bring your connected drives and personal tools into one organized workspace.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <ButtonLink href="/login" className="flex items-center gap-2 rounded-sm bg-[var(--landing-gold)] text-[var(--landing-bg)] text-sm font-bold uppercase tracking-wider px-5 py-2 hover:bg-[var(--landing-purple-hover)] transition-colors">
                <ArrowRight className="w-3 h-3" /> ACCESS THE VAULT
              </ButtonLink>
              <ButtonLink href="#features" variant="ghost" className="flex items-center gap-2 rounded-sm border-2 border-[var(--landing-gold)] py-2 px-4 text-sm font-medium text-[var(--landing-muted)] hover:bg-[var(--landing-purple)] hover:text-[var(--landing-text)] transition-colors">
                <Play className="w-3 h-3" /> BACK TO FEATURES
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}