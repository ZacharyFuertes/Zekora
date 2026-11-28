import Link from "next/link"

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "Dashboard", href: "#dashboard" },
]

export function Footer() {
  return (
    <footer className="landing-footer border-t border-[var(--landing-border)]">
      <div className="landing-footer-inner">
        <div className="landing-footer-brand">
          <Link href="/" className="dz-mono inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide dz-fg-white">
            <span className="dz-fg-cyan">&gt;</span>
            <span>Zekora</span>
          </Link>
          <p className="landing-footer-tagline">
            One encrypted vault over every Google Drive you already own.
          </p>
          <p className="landing-footer-copyright">
            &copy; {new Date().getFullYear()} Zekora. All rights reserved.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="landing-footer-nav">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href} className="dz-link landing-footer-link">
              {link.label}
            </a>
          ))}
          <Link href="/login" className="dz-link landing-footer-link landing-footer-access">
            Access the vault
          </Link>
        </nav>
      </div>
    </footer>
  )
}
