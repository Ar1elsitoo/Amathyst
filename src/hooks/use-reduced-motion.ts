'use client'

import { useReducedMotion as useFramerReducedMotion } from 'framer-motion'

export function useReducedMotion(): boolean {
  try {
    return useFramerReducedMotion() ?? false
  } catch {
    return false
  }
}
