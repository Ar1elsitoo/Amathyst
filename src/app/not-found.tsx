'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-luxury-black to-luxury-black/95" />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        className="relative z-10 text-center px-6"
      >
        <motion.span
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-[10px] tracking-[0.3em] uppercase text-luxury-gold/40"
        >
          Error 404
        </motion.span>
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="text-display-lg font-display text-luxury-cream mt-4"
        >
          Beyond our
          <br />
          <span className="text-gradient-gold">collection</span>
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="mt-6 text-sm text-luxury-silver/50 max-w-md mx-auto"
        >
          The page you seek does not exist in our curated world. 
          Let us guide you back to excellence.
        </motion.p>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          className="mt-10"
        >
          <Link href="/">
            <Button variant="primary" size="lg" icon={<ArrowLeft size={16} />}>
              Return Home
            </Button>
          </Link>
        </motion.div>
      </motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[600px] h-[600px] rounded-full border border-luxury-gold/5 pointer-events-none"
      />
    </div>
  )
}
