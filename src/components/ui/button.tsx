'use client'

import { forwardRef, useState, type ReactNode, type ComponentPropsWithoutRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const variants = {
  primary:
    'bg-luxury-gold text-luxury-black hover:bg-luxury-champagne border border-luxury-gold',
  secondary:
    'bg-transparent text-luxury-cream border border-white/20 hover:bg-white/5 hover:border-white/40',
  ghost: 'bg-transparent text-luxury-cream hover:text-white hover:bg-white/5',
  outline: 'bg-transparent text-luxury-gold border border-luxury-gold hover:bg-luxury-gold/10',
} as const

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  xl: 'px-10 py-5 text-lg',
} as const

interface ButtonProps extends ComponentPropsWithoutRef<typeof motion.button> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  icon?: ReactNode
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', icon, fullWidth, children, ...props }, ref) => {
    const [hovered, setHovered] = useState(false)

    return (
      <motion.button
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className={cn(
          'relative inline-flex items-center justify-center gap-2 font-body font-medium tracking-wider uppercase transition-colors duration-500',
          'premium-transition',
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          'disabled:opacity-40 disabled:cursor-not-allowed',
          'group overflow-hidden',
          className
        )}
        {...props}
      >
        {variant === 'primary' && (
          <motion.span
            initial={{ x: '-100%' }}
            animate={{ x: hovered ? '0%' : '-100%' }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="absolute inset-0 bg-gradient-to-r from-luxury-champagne/20 via-white/10 to-transparent"
          />
        )}
        {icon && (
          <motion.span
            animate={{ x: hovered ? 3 : 0 }}
            transition={{ duration: 0.2 }}
            className="w-4 h-4 inline-flex items-center justify-center"
          >
            {icon}
          </motion.span>
        )}
        <motion.span
          animate={hovered ? { y: -1 } : { y: 0 }}
          transition={{ duration: 0.2 }}
          className="relative z-10"
        >
          {children}
        </motion.span>
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
