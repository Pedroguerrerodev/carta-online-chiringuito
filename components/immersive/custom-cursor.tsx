"use client"

import { useEffect, useRef, useState } from "react"

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let rafId = 0

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`
      setVisible(true)
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15
      ringY += (mouseY - ringY) * 0.15
      ring.style.transform = `translate3d(${ringX - 16}px, ${ringY - 16}px, 0)`
      rafId = requestAnimationFrame(animate)
    }

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      setHovering(!!target.closest("a, button, [data-cursor-hover]"))
    }

    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)

    window.addEventListener("mousemove", handleMove)
    window.addEventListener("mouseover", handleOver)
    document.documentElement.addEventListener("mouseleave", handleLeave)
    document.documentElement.addEventListener("mouseenter", handleEnter)

    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("mousemove", handleMove)
      window.removeEventListener("mouseover", handleOver)
      document.documentElement.removeEventListener("mouseleave", handleLeave)
      document.documentElement.removeEventListener("mouseenter", handleEnter)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-foreground rounded-full pointer-events-none z-[9999] hidden md:block"
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.2s ease",
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full border border-foreground pointer-events-none z-[9998] hidden md:block mix-blend-difference"
        style={{
          width: hovering ? "64px" : "32px",
          height: hovering ? "64px" : "32px",
          marginLeft: hovering ? "-16px" : "0px",
          marginTop: hovering ? "-16px" : "0px",
          opacity: visible ? (hovering ? 0.8 : 0.4) : 0,
          transition:
            "width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease, margin 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />
    </>
  )
}
