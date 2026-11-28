import Link from "next/link"

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "Dashboard", href: "#dashboard" },
]

export function Footer() {
  return (
    <footer className="border-t border-[var(--landing-border)] bg-[var(--landing-bg-deep)]">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-5 px-6 py-7 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="dz-mono text-xs font-bold uppercase tracking-wide dz-fg-white">
            <span className="dz-fg-cyan">&gt;</span> Zekora
          </Link>
          <p className="mt-2 max-w-[48ch] text-[0.625rem] leading-relaxed dz-fg-muted">
            One encrypted vault over every Google Drive you already own.
          </p>
          <p className="mt-3 dz-mono text-[0.55rem] uppercase tracking-wide dz-fg-muted">
            © {new Date().getFullYear()} Zekora. All rights reserved.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href} className="dz-link text-[0.625rem] uppercase tracking-wide">
              {link.label}
            </a>
          ))}
          <Link href="/login" className="dz-link text-[0.625rem] uppercase tracking-wide">Access</Link>
        </nav>
      </div>
    </footer>
  )
}
