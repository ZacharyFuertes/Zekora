import {
  Bot,
  Box,
  CalendarClock,
  Check,
  Cloud,
  LockKeyhole,
  FileText,
  Folder,
  HardDrive,
  KeyRound,
  NotebookPen,
  Search,
  Settings,
  Upload,
} from "lucide-react"

const sidebar = [
  { label: "Dashboard", Icon: Box, active: true },
  { label: "My Drives", Icon: HardDrive },
  { label: "Vault", Icon: LockKeyhole },
  { label: "Passwords", Icon: KeyRound },
  { label: "Notes", Icon: NotebookPen },
  { label: "Collections", Icon: Folder },
  { label: "AI Assistant", Icon: Bot },
]

function LockIcon(props: React.ComponentProps<"svg">) {
  return <Cloud {...props} />
}

export function DashboardPreview() {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.8fr]">
      <div className="landing-dashboard-frame">
        <div className="landing-dashboard-sidebar">
          <span className="dz-mono mb-4 text-[0.7rem] font-bold dz-fg">&gt; ZEKORA</span>
          <nav aria-label="Dashboard preview" className="grid gap-1">
            {sidebar.map(({ label, Icon, active }) => (
              <span key={label} className={`flex items-center gap-2 px-2 py-1.5 text-[0.58rem] ${active ? "bg-purple-900/70 text-white" : "text-purple-100/70"}`}>
                <Icon aria-hidden="true" className="h-3 w-3" />{label}
              </span>
            ))}
            <span className="mt-3 flex items-center gap-2 border-t border-purple-300/20 px-2 pt-3 text-[0.58rem] text-purple-100/70">
              <Settings aria-hidden="true" className="h-3 w-3" /> Settings
            </span>
          </nav>
        </div>
        <div className="landing-dashboard-screen">
          <div className="flex items-center gap-3 border-b border-purple-300/20 pb-2 text-[0.58rem] text-purple-100/70">
            <Search aria-hidden="true" className="h-3 w-3" /> Search files and vault
            <span className="ml-auto">? ? ?</span>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="dz-mono text-[0.6rem] dz-fg-muted">DASHBOARD</p>
              <p className="mt-1 text-sm font-bold dz-fg-white">Welcome back, Zach.</p>
            </div>
            <button type="button" className="flex items-center gap-1 border border-purple-400/50 px-2 py-1 text-[0.58rem] dz-fg-white">
              <Upload className="h-3 w-3" /> Upload
            </button>
          </div>
          <div className="mt-3 border border-purple-400/50 bg-[#251435] p-3">
            <div className="flex justify-between text-[0.6rem] dz-fg-white">
              <span>Storage pool</span><span>18.7 GB / 100 GB</span>
            </div>
            <div className="mt-2 h-2 border border-purple-300/60 p-[1px]">
              <div className="h-full w-[19%] bg-gradient-to-r from-amber-300 to-purple-400" />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { label: "Linked Drives", value: "3 Accounts", Icon: HardDrive },
              { label: "Total Files", value: "12,420", Icon: FileText },
              { label: "Collections", value: "8", Icon: Folder },
              { label: "Last Activity", value: "2 minutes ago", Icon: CalendarClock },
            ].map(({ label, value, Icon }) => (
              <div key={label} className="flex items-center gap-2 border border-purple-300/30 bg-[#21142f] p-2">
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0 dz-fg" />
                <span className="text-[0.58rem] leading-relaxed dz-fg-muted">{label}<strong className="block dz-fg-white">{value}</strong></span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Upload file", "New note", "Ask AI"].map((action) => (
              <span key={action} className="flex items-center gap-1 border border-purple-300/30 px-2 py-1 text-[0.58rem] dz-fg-muted">
                <Check aria-hidden="true" className="h-3 w-3 dz-fg-cyan" />{action}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="landing-dashboard-copy">
        <p className="dz-mono text-[0.625rem] uppercase tracking-wider dz-fg-cyan">// Dashboard</p>
        <h2 className="dz-mono mt-3 text-xl font-bold uppercase leading-snug dz-fg-white sm:text-2xl">
          Your storage command center.
        </h2>
        <p className="mt-3 text-sm leading-relaxed dz-fg-muted">
          A clean, game-inspired interface that brings your drives, vault, passwords, and notes together.
        </p>
        <ul className="mt-4 grid gap-2 text-xs dz-fg-white">
          {["All-in-one file explorer", "Secure, private vault", "AI-powered assistance", "Organized and distraction-free"].map((item) => (
            <li key={item} className="flex items-center gap-2"><Check aria-hidden="true" className="h-4 w-4 dz-fg-cyan" />{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}


