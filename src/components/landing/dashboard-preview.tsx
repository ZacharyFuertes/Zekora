import { ButtonLink } from "@/components/ui/button"

export function DashboardPreview() {
  return (
    <div className="grid lg:grid-cols-2 gap-8 items-center">
      {/* Left sidebar + dashboard mockup */}
      <div>
        {/* Left sidebar with navigation */}
        <div className="space-y-2">
          <div className="flex items-center gap-3 py-2 border-b border-[var(--landing-border)] border-t border-[var(--landing-surface-raised)]">
            <div className="w-8 h-8 rounded-sm bg-[var(--landing-purple)] flex items-center justify-center text-[var(--landing-bg)] text-xs font-bold">Z</div>
            <span className="text-[var(--landing-text)] font-bold uppercase tracking-wider">Zekora</span>
          </div>
          <nav className="space-y-1">
            <a href="#modules" className="text-[var(--landing-muted)] hover:text-[var(--landing-text)] transition-colors text-sm">
              Dashboard
            </a>
            <a href="#proof" className="text-[var(--landing-muted)] hover:text-[var(--landing-text)] transition-colors text-sm">
              My Drives
            </a>
            <a href="#" className="text-[var(--landing-muted)] hover:text-[var(--landing-text)] transition-colors text-sm">
              Vault
            </a>
            <a href="#" className="text-[var(--landing-muted)] hover:text-[var(--landing-text)] transition-colors text-sm">
              Passwords
            </a>
            <a href="#" className="text-[var(--landing-muted)] hover:text-[var(--landing-text)] transition-colors text-sm">
              Notes
            </a>
            <a href="#ai" className="text-[var(--landing-muted)] hover:text-[var(--landing-text)] transition-colors text-sm">
              AI Assistant
            </a>
          </nav>
        </div>

        {/* Top bar with search and user */}
        <div className="mt-6 flex items-center justify-between">
          <div className="relative">
            <input
              type="text"
              className="w-64 pl-3 pr-6 py-2 rounded-sm bg-[var(--landing-surface)] border border-[var(--landing-border)] text-[var(--landing-muted)] placeholder-[Search...] focus:border-[var(--landing-purple)]"
              placeholder="Search..."
            />
            <span className="absolute right-3 text-[var(--landing-muted)] text-xs">🔍</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[var(--landing-purple)]/20 flex items-center justify-center text-[var(--landing-purple)] text-xs font-bold">U</div>
            <span className="text-[var(--landing-muted)] text-sm">Welcome back</span>
          </div>
        </div>

        {/* Storage pool meter */}
        <div className="mt-6 bg-[var(--landing-surface)] rounded-sm p-4 border border-[var(--landing-border)]">
          <div className="text-[var(--landing-muted)] text-sm mb-2">Storage pool</div>
          <div className="h-2 bg-[var(--landing-surface-raised)] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[var(--landing-purple)] to-[var(--landing-gold)] rounded-full transition-width"
              style={{ width: "62%" }}
            />
            <span className="absolute right-2 text-[0.625rem] text-[var(--landing-muted)]/50">12.4 GB / 20 GB</span>
          </div>
        </div>

        {/* Connected drive summary cards */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="bg-[var(--landing-surface-raised)] rounded-sm p-2 text-[0.625rem] text-[var(--landing-muted)]">
            Drive A (linked)
          </div>
          <div className="bg-[var(--landing-surface-raised)] rounded-sm p-2 text-[0.625rem] text-[var(--landing-muted)]">
            Drive B (linked)
          </div>
        </div>

        {/* Quick action buttons */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <ButtonLink href="#" className="py-2 rounded-sm bg-[var(--landing-purple)]/20 text-[var(--landing-purple)] text-xs font-bold uppercase tracking-wider">
            Upload File
          </ButtonLink>
          <ButtonLink href="#" className="py-2 rounded-sm bg-[var(--landing-purple)]/20 text-[var(--landing-purple)] text-xs font-bold uppercase tracking-wider">
            New Note
          </ButtonLink>
          <ButtonLink href="#" className="py-2 rounded-sm bg-[var(--landing-purple)]/20 text-[var(--landing-purple)] text-xs font-bold uppercase tracking-wider">
            Ask AI
          </ButtonLink>
        </div>
      </div>

      {/* Right side: explanatory text */}
      <div>
        <h2 className="text-[var(--landing-text)] text-2xl md:text-3xl font-bold uppercase tracking-wider mb-4">
          Your Storage Command Center
        </h2>
        <p className="text-[var(--landing-muted)] text-base leading-relaxed mb-6">
          A single workspace for connected drives, storage usage, recent files, and the tools that help keep your vault organized.
        </p>
        <ul className="space-y-2 text-[var(--landing-muted)] text-sm">
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-[var(--landing-cyan)] mt-1 flex-shrink-0" />
            <span>One place to browse connected drives</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-[var(--landing-cyan)] mt-1 flex-shrink-0" />
            <span>Storage pool visibility</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-2 h-2 rounded-full bg-[var(--landing-cyan)] mt-1 flex-shrink-0" />
            <span>Quick access to vault tools</span>
          </li>
        </ul>
      </div>
    </div>
  )
}