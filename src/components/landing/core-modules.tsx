import { HardDrive, KeyRound, LockKeyhole, NotebookPen } from "lucide-react"

const modules = [
  {
    id: "01",
    title: "Multi-drive pooling",
    description: "Link several Google Drive accounts and let Zekora route uploads to the account with the most free space.",
    Icon: HardDrive,
  },
  {
    id: "02",
    title: "Hidden vault",
    description: "A second compartment with its own password. Files stay encrypted until you unlock it again.",
    Icon: LockKeyhole,
  },
  {
    id: "03",
    title: "Encrypted passwords",
    description: "Store credentials with AES-256-CBC encryption, keeping your accounts secure and organized.",
    Icon: KeyRound,
  },
  {
    id: "04",
    title: "Notes & collections",
    description: "Write notes, group files into collections, and keep your research, school, or work files in order.",
    Icon: NotebookPen,
  },
]

export function CoreModules() {
  return (
    <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-2">
      {modules.map(({ id, title, description, Icon }) => (
        <article key={id} className="landing-module-card group relative flex gap-4 border border-[var(--landing-purple)]/80 p-4 transition-colors hover:border-[var(--landing-purple-hover)]">
          <Icon aria-hidden="true" className="mt-0.5 h-7 w-7 shrink-0 dz-fg" strokeWidth={1.8} />
          <div className="pr-8">
            <h3 className="dz-mono text-[0.7rem] font-bold uppercase tracking-wide dz-fg-white">{title}</h3>
            <p className="mt-2 text-[0.72rem] leading-relaxed dz-fg-muted">{description}</p>
          </div>
          <span className="dz-mono absolute right-3 top-3 text-xs font-bold dz-fg">{id}</span>
        </article>
      ))}
    </div>
  )
}
