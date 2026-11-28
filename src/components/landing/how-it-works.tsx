export function HowItWorks() {
  return (
    <div className="py-4 border-t border-[var(--landing-border)] border-b border-[var(--landing-surface-raised)]">
      <div className="max-w-2xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-6">
          <div className="flex flex-col items-center gap-2">
            <span className="w-8 h-8 rounded-sm bg-[var(--landing-purple)] flex items-center justify-center text-[var(--landing-bg)] text-xs font-bold">1</span>
            <h4 className="text-[var(--landing-purple)] text-xs font-bold uppercase tracking-wider">CONNECT YOUR DRIVES</h4>
            <p className="text-[var(--landing-muted)] text-xs">Authorize the Google Drive accounts you want to use with Zekora.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="w-8 h-8 rounded-sm bg-[var(--landing-purple)]/20 flex items-center justify-center text-[var(--landing-purple)] text-xs font-bold">2</span>
            <h4 className="text-[var(--landing-purple)] text-xs font-bold uppercase tracking-wider">BROWSE AND ORGANIZE</h4>
            <p className="text-[var(--landing-muted)] text-xs">Search and manage files across linked accounts, then use notes, tags, and collections to organize information.</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="w-8 h-8 rounded-sm bg-[var(--landing-gold)]/20 flex items-center justify-center text-[var(--landing-gold)] text-xs font-bold">3</span>
            <h4 className="text-[var(--landing-gold)] text-xs font-bold uppercase tracking-wider">USE YOUR VAULT TOOLS</h4>
            <p className="text-[var(--landing-muted)] text-xs">Access password entries, the separate Hidden Vault, activity history, and the AI assistant from the dashboard.</p>
          </div>
        </div>
      </div>
    </div>
  )
}