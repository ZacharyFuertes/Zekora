import { ArrowRight } from "lucide-react"

export interface ProductPillarsProps {
  icon: "multi-drive" | "organization" | "assistant"
  label: string
  supporting: string
}

export function ProductPillars({ icon, label, supporting }: ProductPillarsProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <span
        className="w-6 h-6 rounded-sm bg-[var(--landing-purple)] flex items-center justify-center text-[var(--landing-bg)] text-xs font-bold"
      >
        {icon === "multi-drive" ? "MD" : icon === "organization" ? "OV" : "VA"}
      </span>
      <h3 className="text-[var(--landing-purple)] text-sm font-bold uppercase tracking-wider">{label}</h3>
      <p className="text-[var(--landing-muted)] text-xs leading-relaxed">{supporting}</p>
    </div>
  )
}