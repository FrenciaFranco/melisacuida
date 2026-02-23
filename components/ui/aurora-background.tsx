"use client"

import type { HTMLProps, ReactNode } from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

interface AuroraBackgroundProps extends HTMLProps<HTMLDivElement> {
  children: ReactNode
  showRadialGradient?: boolean
}

export function AuroraBackground({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) {
  return (
    <main className="relative">
      <div
        className={cn("relative flex flex-col items-center justify-center overflow-hidden", className)}
        {...props}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,#fff6e5_0%,#fef4df_28%,#f8f1e7_60%,#f3eee8_100%)]" />

          <motion.div
            className="absolute -left-28 top-6 h-72 w-72 rounded-full bg-[#ff9f6e]/55 blur-3xl"
            animate={{ x: [0, 70, -10, 0], y: [0, 30, 75, 0], scale: [1, 1.16, 0.96, 1] }}
            transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[-70px] top-20 h-80 w-80 rounded-full bg-[#65c8ff]/45 blur-3xl"
            animate={{ x: [0, -90, 10, 0], y: [0, -15, 45, 0], scale: [1, 0.9, 1.14, 1] }}
            transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-[-90px] left-[20%] h-96 w-96 rounded-full bg-[#79d6a0]/40 blur-3xl"
            animate={{ x: [0, 55, -45, 0], y: [0, -35, -10, 0], scale: [1, 1.1, 0.92, 1] }}
            transition={{ duration: 24, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-[-50px] right-[18%] h-72 w-72 rounded-full bg-[#d39cff]/28 blur-3xl"
            animate={{ x: [0, -35, 60, 0], y: [0, -30, 20, 0], scale: [1, 1.2, 0.95, 1] }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />

          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08),rgba(255,255,255,0.34))] backdrop-blur-[2px]" />
          {showRadialGradient ? (
            <div className="absolute inset-0 [mask-image:radial-gradient(circle_at_35%_30%,black_20%,transparent_75%)] bg-white/10" />
          ) : null}
        </div>

        <div className="relative z-10 w-full">{children}</div>
      </div>
    </main>
  )
}
