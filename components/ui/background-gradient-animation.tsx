"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

type BackgroundGradientProps = {
  gradientBackgroundStart?: string
  gradientBackgroundEnd?: string
  firstColor?: string
  secondColor?: string
  thirdColor?: string
  fourthColor?: string
  fifthColor?: string
  pointerColor?: string
  size?: string
  blendingValue?: string
  children?: React.ReactNode
  className?: string
  interactive?: boolean
  containerClassName?: string
}

export function BackgroundGradientAnimation({
  gradientBackgroundStart = "rgb(248, 236, 217)",
  gradientBackgroundEnd = "rgb(234, 246, 235)",
  firstColor = "235, 149, 50",
  secondColor = "196, 143, 72",
  thirdColor = "84, 161, 130",
  fourthColor = "209, 120, 88",
  fifthColor = "232, 176, 94",
  pointerColor = "244, 166, 88",
  size = "70%",
  blendingValue = "soft-light",
  children,
  className,
  interactive = true,
  containerClassName
}: BackgroundGradientProps) {
  const interactiveRef = useRef<HTMLDivElement>(null)

  const [curX, setCurX] = useState(0)
  const [curY, setCurY] = useState(0)
  const [tgX, setTgX] = useState(0)
  const [tgY, setTgY] = useState(0)

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty("--gradient-background-start", gradientBackgroundStart)
    root.style.setProperty("--gradient-background-end", gradientBackgroundEnd)
    root.style.setProperty("--first-color", firstColor)
    root.style.setProperty("--second-color", secondColor)
    root.style.setProperty("--third-color", thirdColor)
    root.style.setProperty("--fourth-color", fourthColor)
    root.style.setProperty("--fifth-color", fifthColor)
    root.style.setProperty("--pointer-color", pointerColor)
    root.style.setProperty("--size", size)
    root.style.setProperty("--blending-value", blendingValue)
  }, [
    blendingValue,
    fifthColor,
    firstColor,
    fourthColor,
    gradientBackgroundEnd,
    gradientBackgroundStart,
    pointerColor,
    secondColor,
    size,
    thirdColor
  ])

  useEffect(() => {
    function move() {
      if (!interactiveRef.current) return
      setCurX((prevX) => prevX + (tgX - prevX) / 20)
      setCurY((prevY) => prevY + (tgY - prevY) / 20)
      interactiveRef.current.style.transform = `translate(${Math.round(curX)}px, ${Math.round(curY)}px)`
    }

    move()
  }, [curX, curY, tgX, tgY])

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!interactiveRef.current) return
    const rect = interactiveRef.current.getBoundingClientRect()
    setTgX(event.clientX - rect.left)
    setTgY(event.clientY - rect.top)
  }

  const [isSafari, setIsSafari] = useState(false)

  useEffect(() => {
    setIsSafari(/^((?!chrome|android).)*safari/i.test(navigator.userAgent))
  }, [])

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[linear-gradient(35deg,var(--gradient-background-start),var(--gradient-background-end))]",
        containerClassName
      )}
    >
      <svg className="hidden">
        <defs>
          <filter id="blurMe">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div className={cn("relative z-10", className)}>{children}</div>

      <div
        className={cn(
          "pointer-events-none absolute inset-0 h-full w-full blur-lg",
          isSafari ? "blur-2xl" : "[filter:url(#blurMe)_blur(40px)]"
        )}
      >
        <div
          className={cn(
            "absolute [background:radial-gradient(circle_at_center,_var(--first-color)_0,_var(--first-color)_50%)_no-repeat]",
            "[mix-blend-mode:var(--blending-value)] h-[var(--size)] w-[var(--size)]",
            "left-[calc(50%-var(--size)/2)] top-[calc(50%-var(--size)/2)]",
            "[transform-origin:center_center] animate-first opacity-100"
          )}
        />
        <div
          className={cn(
            "absolute [background:radial-gradient(circle_at_center,_rgba(var(--second-color),_0.82)_0,_rgba(var(--second-color),_0)_50%)_no-repeat]",
            "[mix-blend-mode:var(--blending-value)] h-[var(--size)] w-[var(--size)]",
            "left-[calc(50%-var(--size)/2)] top-[calc(50%-var(--size)/2)]",
            "[transform-origin:calc(50%-400px)] animate-second opacity-100"
          )}
        />
        <div
          className={cn(
            "absolute [background:radial-gradient(circle_at_center,_rgba(var(--third-color),_0.82)_0,_rgba(var(--third-color),_0)_50%)_no-repeat]",
            "[mix-blend-mode:var(--blending-value)] h-[var(--size)] w-[var(--size)]",
            "left-[calc(50%-var(--size)/2)] top-[calc(50%-var(--size)/2)]",
            "[transform-origin:calc(50%+400px)] animate-third opacity-100"
          )}
        />
        <div
          className={cn(
            "absolute [background:radial-gradient(circle_at_center,_rgba(var(--fourth-color),_0.8)_0,_rgba(var(--fourth-color),_0)_50%)_no-repeat]",
            "[mix-blend-mode:var(--blending-value)] h-[var(--size)] w-[var(--size)]",
            "left-[calc(50%-var(--size)/2)] top-[calc(50%-var(--size)/2)]",
            "[transform-origin:calc(50%-200px)] animate-fourth opacity-80"
          )}
        />
        <div
          className={cn(
            "absolute [background:radial-gradient(circle_at_center,_rgba(var(--fifth-color),_0.8)_0,_rgba(var(--fifth-color),_0)_50%)_no-repeat]",
            "[mix-blend-mode:var(--blending-value)] h-[var(--size)] w-[var(--size)]",
            "left-[calc(50%-var(--size)/2)] top-[calc(50%-var(--size)/2)]",
            "[transform-origin:calc(50%-800px)_calc(50%+800px)] animate-fifth opacity-100"
          )}
        />

        {interactive && (
          <div
            ref={interactiveRef}
            onMouseMove={handleMouseMove}
            className={cn(
              "absolute [background:radial-gradient(circle_at_center,_rgba(var(--pointer-color),_0.82)_0,_rgba(var(--pointer-color),_0)_50%)_no-repeat]",
              "[mix-blend-mode:var(--blending-value)] -left-1/2 -top-1/2 h-full w-full opacity-70"
            )}
          />
        )}
      </div>
    </div>
  )
}
