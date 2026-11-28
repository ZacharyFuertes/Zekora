export interface CoreModule {
  id: number
  title: string
  description: string
  icon: "multi-drive" | "vault" | "password" | "notes"
}

export const coreModules: CoreModule[] = [
  {
    id: 1,
    title: "MULTI-DRIVE POOLING",
    description: "Combine connected Google Drive accounts into one workspace. Smart upload routes files to the account with the most free space.",
    icon: "multi-drive",
  },
  {
    id: 2,
    title: "HIDDEN VAULT",
    description: "Separate password-protected compartment with its own access step and activity logs.",
    icon: "vault",
  },
  {
    id: 3,
    title: "ENCRYPTED PASSWORDS",
    description: "Password manager and encrypted credential storage. Keep account credentials organized in one place.",
    icon: "password",
  },
  {
    id: 4,
    title: "NOTES & COLLECTIONS",
    description: "Group notes and related information with tags and collections. Vault-aware AI assistance included.",
    icon: "notes",
  },
]

export function CoreModules() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
      {coreModules.map((module) => (
        <div
          key={module.id}
          className="group relative rounded-sm border border-[var(--landing-purple)] bg-[var(--landing-surface)] p-6 transition-colors hover:border-[var(--landing-purple-hover)] hover:shadow-[0_0_0_1px_rgba(167,139,250,0.3)]"
        >
          {/* Icon frame in top-right */}
          <span
            className="absolute top-2 right-2 w-6 h-6 rounded-sm bg-[var(--landing-purple)]/20 flex items-center justify-center text-[var(--landing-purple)] text-xs font-bold"
          >
            {module.id}
          </span>
          <div className="mt-4 flex items-center gap-2">
            <span className="w-4 h-4 rounded-sm bg-[var(--landing-purple)]/20 flex items-center justify-center text-[var(--landing-purple)] text-xs font-bold">{module.icon === "multi-drive" ? "MD" : module.icon === "vault" ? "VH" : module.icon === "password" ? "PW" : "NC"}</span>
            <h4 className="text-[var(--landing-text)] font-bold uppercase tracking-wider">{module.title}</h4>
          </div>
          <p className="mt-2 text-[var(--landing-muted)] text-sm leading-relaxed">{module.description}</p>
        </div>
      ))}
    </div>
  )
}