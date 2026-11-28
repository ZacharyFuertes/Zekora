import Image from "next/image"
import { heroCopy } from "@/data/landing"
import { ButtonLink } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[680px] min-w-full overflow-hidden"
      style={{
        backgroundImage: "url('/landing-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center 55%",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Absolute background layer */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/landing-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 55%",
          backgroundRepeat: "no-repeat",
          filter: "brightness(0.6)",
        }}
      />
      {/* Content layer above the background */}
      <div
        className="relative z-10 min-h-full flex flex-col items-center text-center pt-20 pb-12"
        style={{ minHeight: "680px" }}
      >
        {/* Logo brand mark */}
        <div className="mb-6 flex flex-col items-center gap-2">
          <Image
            src="/zekora-logo-figma.svg"
            alt="Zekora"
            width={340}
            height={117}
            className="block"
            loading="lazy"
          />
          <span className="text-[var(--landing-cyan)] text-xs font-pixel uppercase tracking-wider">THE DIGITAL VAULT</span>
        </div>

        <h1
          id="hero-heading"
          className="mt-8 text-[clamp(2rem,6vw,4rem)] font-bold uppercase leading-[1.15] tracking-normal text-[var(--landing-text)] text-center"
        >
          LINK EVERY GOOGLE DRIVE YOU OWN INTO ONE FILE EXPLORER
        </h1>

        <p className="dz-mono mt-3 text-[clamp(0.875rem,3vw,1rem)] uppercase tracking-[0.1em] text-[var(--landing-muted)] sm:text-[1rem] text-center">
          {heroCopy.subtitle}
        </p>

        <p className="mt-4 max-w-sm mx-auto text-[0.875rem] leading-relaxed text-[var(--landing-muted)] text-center">
          Passwords, notes, hidden files, and an AI assistant stay behind the same login, and every action leaves an audit trail.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-2 items-center justify-center">
          <ButtonLink
            href="/login"
            className="flex items-center gap-2 rounded-sm border-2 border-[var(--landing-gold)] bg-[var(--landing-gold)] text-[var(--landing-bg)] text-sm font-bold uppercase tracking-wider hover:bg-[var(--landing-purple-hover)] hover:text-[var(--landing-text)] transition-colors px-6 py-3"
          >
            <span className="hidden sm:inline">ENTER THE VAULT</span>
            <ArrowRight className="w-4 h-4" />
          </ButtonLink>
          <ButtonLink
            href="#features"
            variant="ghost"
            className="flex items-center gap-2 rounded-sm border-2 border-[var(--landing-gold)] py-3 px-6 text-sm font-medium text-[var(--landing-muted)] hover:bg-[var(--landing-purple)] hover:text-[var(--landing-text)] transition-colors"
          >
            <span className="hidden sm:inline">VIEW DEMO</span>
            <Play className="w-4 h-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}