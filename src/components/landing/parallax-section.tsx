"use client"

import { motion, useScroll, type HTMLMotionProps, type MotionStyle } from "framer-motion"
import { useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

type ParallaxSectionProps = Omit<HTMLMotionProps<"section">, "ref" | "children"> & {
  artworkClassName: string
  children: ReactNode
}

export function ParallaxSection({ artworkClassName, className, children, ...sectionProps }: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  // Scroll progress is published as a CSS custom property, so each depth plane's
  // translate is computed by the compositor and React never re-renders on scroll.
  const progressStyle = { "--parallax-progress": scrollYProgress } as MotionStyle

  return (
    <motion.section
      {...sectionProps}
      ref={sectionRef}
      className={cn("landing-background-section landing-parallax-section", className)}
      style={progressStyle}
    >
      <div aria-hidden="true" className={cn("landing-parallax-layer landing-parallax-art", artworkClassName)} />
      <div aria-hidden="true" className="landing-parallax-layer landing-parallax-haze" />
      <div aria-hidden="true" className="landing-parallax-layer landing-parallax-framing" />
      {children}
    </motion.section>
  )
}
