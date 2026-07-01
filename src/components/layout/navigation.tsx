'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useScrollY } from '@/hooks/use-scroll'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const navLinks = [
  { label: 'Collection', href: '/collection' },
  { label: 'Bespoke', href: '/bespoke' },
  { label: 'Experience', href: '/experience' },
  { label: 'Concierge', href: '/concierge' },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const scrollY = useScrollY()
  const isScrolled = scrollY > 50

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: mounted ? 0 : -100 }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-700 premium-transition',
          isScrolled
            ? 'bg-luxury-black/80 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <Link href="/" className="relative z-10 group">
              <motion.span
                whileHover={{ scale: 1.02 }}
                className="text-2xl lg:text-3xl font-display font-bold tracking-[0.15em] text-gradient-gold block"
              >
                AMATHYST
              </motion.span>
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-luxury-gold to-transparent transition-all duration-500 group-hover:w-full premium-transition" />
            </Link>

            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : -10 }}
                  transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1], delay: 0.2 + i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="text-sm tracking-[0.2em] uppercase text-luxury-silver/70 hover:text-luxury-cream transition-colors duration-300 relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-luxury-gold transition-all duration-500 group-hover:w-full premium-transition" />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: mounted ? 1 : 0, scale: mounted ? 1 : 0.9 }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1], delay: 0.4 }}
              >
                <Link href="/auth">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: mounted ? 1 : 0, scale: mounted ? 1 : 0.9 }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1], delay: 0.5 }}
              >
                <Link href="/contact">
                  <Button variant="primary" size="sm">Enquire</Button>
                </Link>
              </motion.div>
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: mounted ? 1 : 0 }}
              transition={{ delay: 0.5 }}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative z-10 p-2 text-luxury-cream"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X size={24} />
                  </motion.span>
                ) : (
                  <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu size={24} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(40px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 z-40 bg-luxury-black/95 flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  transition={{ delay: 0.1 + i * 0.08, ease: [0.25, 1, 0.5, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl lg:text-5xl font-display text-luxury-cream hover:text-luxury-gold transition-colors duration-300 relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-px bg-luxury-gold transition-all duration-500 group-hover:w-full premium-transition" />
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
                className="flex flex-col gap-4 mt-8 w-full max-w-[280px]"
              >
                <Link href="/auth" className="w-full">
                  <Button variant="outline" fullWidth>Sign In</Button>
                </Link>
                <Link href="/contact" className="w-full">
                  <Button variant="primary" fullWidth>Enquire Now</Button>
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
