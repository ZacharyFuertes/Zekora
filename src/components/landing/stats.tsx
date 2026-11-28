"use client"

import { CalendarDays, Database, Zap } from "lucide-react"
import { useCountUp } from "@/hooks/use-count-up"
import { useInView } from "@/hooks/use-in-view"
import { stats, type Stat } from "@/data/landing"
import { cn } from "@/lib/utils"

const statIcons = [Database, CalendarDays, Zap]

function AnimatedStat({ stat, index }: { stat: Stat; index: number }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 })
  const value = useCountUp(stat.value, inView)
  const Icon = statIcons[index]

  return (
    <div
      ref={ref}
      className={cn("landing-stat-card dz-reveal flex items-center gap-4 px-4 py-5 md:px-6", inView && "is-visible")}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <Icon aria-hidden="true" className="h-9 w-9 shrink-0 dz-fg" strokeWidth={1.6} />
      <div className="min-w-0">
        <p className="dz-mono text-xl font-bold leading-tight dz-fg-white sm:text-2xl">
          {stat.prefix}{value.toFixed(stat.decimals ?? 0)}
          <span className="ml-1 dz-fg-cyan">{stat.suffix}</span>
        </p>
        <p className="dz-mono mt-1 text-[0.625rem] uppercase tracking-wide dz-fg-white">{stat.label}</p>
        <p className="mt-1 max-w-[34ch] text-[0.625rem] leading-relaxed dz-fg-muted">{stat.hint}</p>
      </div>
    </div>
  )
}

export function Stats() {
  return (
    <section aria-label="Platform status">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {stats.map((stat, index) => (
          <AnimatedStat key={stat.label} stat={stat} index={index} />
        ))}
      </div>
    </section>
  )
}
