import { ArrowRight } from "lucide-react"
import { ButtonLink } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="py-6 bg-[var(--landing-bg-deep)] overflow-hidden"
    >
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div
          className="rounded-2xl bg-[var(--landing-surface)] border-4 border-[var(--landing-gold)] shadow-lg shadow-[var(--landing-purple)/20] backdrop-blur-sm"
        >
          <div className="px-6 py-6 relative">
            <h2 className="dz-mono text-center text-xl font-bold uppercase tracking-wider text-[var(--landing-text)] sm:text-2xl">
              READY TO ENTER ZEKORA?
            </h2>
            <p className="mt-2 mb-5 text-center text-xs leading-relaxed dz-fg-muted">
              Secure your files. Organize your drives. Start your adventure today.
            </p>
            <div className="flex flex-col sm:items-center gap-3">
              <ButtonLink
                href="/login"
                className="landing-gold-button"
              >
                ACCESS THE VAULT
                <ArrowRight className="w-3 h-3" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}