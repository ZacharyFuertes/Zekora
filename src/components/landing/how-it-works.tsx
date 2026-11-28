export function HowItWorks() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
        <div className="w-12 h-12 rounded-sm bg-[var(--landing-purple)] flex items-center justify-center text-[var(--landing-bg)] text-sm font-bold mr-4 flex-shrink-0">
          1
        </div>
        <div>
          <h4 className="text-[var(--landing-purple)] text-sm font-bold uppercase tracking-wider mb-2">CONNECT YOUR DRIVES</h4>
          <p className="text-[var(--landing-muted)] text-sm">
            Authorize the Google Drive accounts you want to use with Zekora.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
        <div className="w-12 h-12 rounded-sm bg-[var(--landing-purple)]/20 flex items-center justify-center text-[var(--landing-purple)] text-sm font-bold mr-4 flex-shrink-0">
          2
        </div>
        <div>
          <h4 className="text-[var(--landing-purple)] text-sm font-bold uppercase tracking-wider mb-2">BROWSE AND ORGANIZE</h4>
          <p className="text-[var(--landing-muted)] text-sm">
            Search and manage files across linked accounts, then use notes, tags, and collections to organize information.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
        <div className="w-12 h-12 rounded-sm bg-[var(--landing-gold)]/20 flex items-center justify-center text-[var(--landing-gold)] text-sm font-bold mr-4 flex-shrink-0">
          3
        </div>
        <div>
          <h4 className="text-[var(--landing-gold)] text-sm font-bold uppercase tracking-wider mb-2">USE YOUR VAULT TOOLS</h4>
          <p className="text-[var(--landing-muted)] text-sm">
            Access password entries, the separate Hidden Vault, activity history, and the AI assistant from the dashboard.
          </p>
        </div>
      </div>
    </div>
  )
}