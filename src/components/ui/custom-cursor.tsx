'use client'

import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export function CustomCursor() {
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const hover = useMotionValue(0)

  const cursorX = useSpring(mouseX, { stiffness: 250, damping: 25, mass: 0.5 })
  const cursorY = useSpring(mouseY, { stiffness: 250, damping: 25, mass: 0.5 })
  const trailX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 1 })
  const trailY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 1 })

  const scale = useSpring(hover, { stiffness: 300, damping: 25 })
  const dotSize = useTransform(scale, [0, 1], [8, 20])
  const ringSize = useTransform(scale, [0, 1], [32, 60])
  const ringOpacity = useTransform(scale, [0, 1], [0.3, 0.6])

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    const handleHover = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        'a, button, [data-cursor-hover], input, textarea, select'
      )
      hover.set(target ? 1 : 0)
    }
    const handleLeave = () => hover.set(0)

    window.addEventListener('mousemove', handleMouse, { passive: true })
    document.addEventListener('mouseover', handleHover, { passive: true })
    document.addEventListener('mouseout', handleLeave, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouse)
      document.removeEventListener('mouseover', handleHover)
      document.removeEventListener('mouseout', handleLeave)
    }
  }, [mouseX, mouseY, hover])

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        style={{
          left: cursorX,
          top: cursorY,
          width: dotSize,
          height: dotSize,
          borderRadius: '50%',
          backgroundColor: '#d4af37',
          translate: '-50% -50%',
          mixBlendMode: 'difference',
        }}
      />
      <motion.div
        className="fixed pointer-events-none z-[9998]"
        style={{
          left: trailX,
          top: trailY,
          width: ringSize,
          height: ringSize,
          borderRadius: '50%',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          translate: '-50% -50%',
          opacity: ringOpacity,
        }}
      />
    </>
  )
}
