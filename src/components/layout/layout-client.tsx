'use client'

import { useState, useEffect, type ReactNode } from 'react'
import dynamic from 'next/dynamic'

const CustomCursor = dynamic(
  () => import('@/components/ui/custom-cursor').then((m) => m.CustomCursor),
  { ssr: false }
)

const AmbientBg = dynamic(
  () => import('@/components/ui/ambient-bg').then((m) => m.AmbientBg),
  { ssr: false }
)

export function LayoutClient({ children }: { children: ReactNode }) {
  const [isTouchDevice, setIsTouchDevice] = useState(true)

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0)
  }, [])

  return (
    <>
      {!isTouchDevice && <CustomCursor />}
      {!isTouchDevice && <AmbientBg particleCount={30} />}
      {children}
    </>
  )
}
