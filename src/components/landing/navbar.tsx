"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { label: "Features", href: "#features" },
  { label: "Dashboard", href: "#dashboard" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <header className="landing-nav sticky top-0 z-[100] border-b border-[var(--landing-border)] bg-[rgba(10,6,18,0.92)] backdrop-blur-md">
      <div className="mx-auto flex h-12 w-full max-w-[1120px] items-center justify-between px-5">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Zekora home">
          <Image src="/zekora-logo-figma.svg" alt="Zekora" width={120} height={44} preload className="h-auto w-[104px]" />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="dz-mono text-[0.625rem] font-bold uppercase tracking-wide dz-fg-white transition-colors hover:text-[var(--landing-cyan)]">
              {link.label}
            </a>
          ))}
          <Link href="/login" className="landing-nav-access">Access</Link>
        </nav>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="inline-flex h-9 w-9 items-center justify-center border border-[var(--landing-border)] dz-fg-white md:hidden"
        >
          <Menu aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      <div
        id="mobile-navigation"
        className={cn(
          "fixed inset-0 z-[200] flex flex-col bg-[var(--landing-bg)] px-5 py-5 transition-opacity duration-200 md:hidden",
          open ? "pointer-events-auto visible opacity-100" : "pointer-events-none invisible opacity-0"
        )}
        aria-hidden={!open}
      >
        <div className="flex h-10 items-center justify-between border-b border-[var(--landing-border)] pb-2">
          <span className="dz-mono text-xs font-bold uppercase dz-fg-white">Zekora</span>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close navigation menu" className="inline-flex h-9 w-9 items-center justify-center border border-[var(--landing-border)] dz-fg-white">
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-4 flex flex-col">
          {links.map((link, index) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-[var(--landing-border)] py-4 text-xs uppercase dz-fg-white">
              {link.label}<span className="dz-mono text-[0.6rem] dz-fg-muted">{String(index + 1).padStart(2, "0")}</span>
            </a>
          ))}
        </nav>
        <Link href="/login" onClick={() => setOpen(false)} className="landing-nav-access mt-auto text-center">Access the vault</Link>
      </div>
    </header>
  )
}

