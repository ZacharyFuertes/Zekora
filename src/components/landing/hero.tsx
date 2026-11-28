import Image from "next/image"
import { ArrowRight, LockKeyhole, Play } from "lucide-react"
import { ButtonLink } from "@/components/ui/button"

export function Hero() {
  return (
    <div
      aria-labelledby="hero-heading"
      className="landing-hero relative flex min-h-[420px] items-center justify-center overflow-hidden bg-cover bg-center px-6 py-10 text-center sm:min-h-[430px]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,6,18,0.28),rgba(10,6,18,0.12)_55%,rgba(10,6,18,0.55))]" />
      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        <div className="mb-3 flex w-40 items-center justify-center gap-2 text-[var(--landing-purple)]">
          <span className="h-px flex-1 bg-current" />
          <LockKeyhole aria-hidden="true" className="h-6 w-6" />
          <span className="h-px flex-1 bg-current" />
        </div>
        <p className="dz-mono mb-1 text-xs font-bold uppercase tracking-[0.45em] dz-fg-white">Project</p>
        <Image
          src="/zekora-logo-figma.svg"
          alt="Zekora"
          width={360}
          height={132}
          preload
          className="mb-1 h-auto w-[min(82vw,360px)] drop-shadow-[0_0_16px_rgba(189,105,255,0.45)]"
        />
        <h1 id="hero-heading" className="dz-mono mb-4 text-xs font-bold uppercase tracking-[0.34em] dz-fg-white sm:text-sm">
          The Digital Vault
        </h1>
        <p className="max-w-[64ch] text-sm leading-relaxed dz-fg-white sm:text-base">
          Link every Google Drive you own into one file explorer.
        </p>
        <p className="mt-2 max-w-[42ch] text-xs leading-relaxed dz-fg-muted sm:text-sm">
          Passwords, notes, hidden files, and an AI assistant - all secured in one place.
        </p>
        <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row">
          <ButtonLink href="/login" className="landing-gold-button">
            Enter the vault <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="#dashboard" variant="ghost" className="landing-demo-button">
            <Play aria-hidden="true" className="h-3.5 w-3.5 fill-current" /> View demo
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}

