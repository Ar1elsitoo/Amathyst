'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FloatingElementProps {
  children: React.ReactNode
  className?: string
  speed?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  amplitude?: number
  delay?: number
  float?: boolean
}

export function FloatingElement({
  children,
  className,
  speed = 0.3,
  direction = 'up',
  amplitude = 30,
  delay = 0,
  float = true,
}: FloatingElementProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()

  const dirMap = { up: -1, down: 1, left: -1, right: 1 }
  const dir = dirMap[direction]
  const isHorizontal = direction === 'left' || direction === 'right'

  const scrollTransform = useTransform(
    scrollY,
    [0, 1000],
    isHorizontal ? [0, dir * speed * 200] : [0, dir * speed * 200]
  )

  return (
    <motion.div
      ref={ref}
      className={cn('absolute pointer-events-none select-none', className)}
      style={isHorizontal ? { x: scrollTransform } : { y: scrollTransform }}
      animate={
        float
          ? {
              y: isHorizontal ? 0 : [0, amplitude * dir * -1, 0],
              x: isHorizontal ? [0, amplitude * dir * -1, 0] : 0,
            }
          : undefined
      }
      transition={
        float
          ? {
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay,
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  )
}
