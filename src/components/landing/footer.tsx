import Link from "next/link"
import { footerCopy, navLinks } from "@/data/landing"

export function Footer() {
  return (
    <footer className="border-t dz-bd-strong bg-[var(--landing-bg-deep)]">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-8">
        <div className="flex flex-row gap-8 md:items-start md:justify-between">
          <div>
            <Link
              href="/"
              className="dz-mono dz-terminal-cursor inline-flex items-center gap-1 text-[0.75rem] font-bold uppercase tracking-[0.05em] dz-fg-white"
            >
              <span className="dz-fg-cyan">&gt;</span> Zekora
            </Link>
            <p className="mt-3 max-w-[38ch] text-[0.6875rem] leading-[1.9] dz-fg-muted">
              {footerCopy.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="dz-link">
                {link.label}
              </a>
            ))}
            <Link href="/login" className="dz-link">
              Access
            </Link>
          </nav>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pb-3">
          <span className="dz-mono text-[0.625rem] uppercase tracking-[0.05em] dz-fg-muted">
            © {new Date().getFullYear()} Zekora. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  )
}
