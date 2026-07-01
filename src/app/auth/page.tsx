'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AuthForm } from '@/components/auth/login-form'
import { ArrowLeft, Shield } from 'lucide-react'
import Link from 'next/link'
import { FloatingElement } from '@/components/ui/floating-element'

const premiumEase = [0.25, 1, 0.5, 1] as const

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      <FloatingElement className="top-[20%] right-[45%] z-0 hidden lg:block" direction="up" speed={0.1} amplitude={20}>
        <div className="w-20 h-20 rounded-full border border-luxury-gold/10" />
      </FloatingElement>
      <FloatingElement className="bottom-[30%] left-[40%] z-0 hidden lg:block" direction="down" speed={0.15} amplitude={15}>
        <div className="w-3 h-3 rounded-full bg-luxury-gold/20" />
      </FloatingElement>

      <div className="flex-1 flex items-center justify-center px-6 lg:px-16 pt-24 pb-16 relative z-10">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: premiumEase }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-luxury-silver/50 hover:text-luxury-silver/80 transition-colors mb-12 group"
            >
              <motion.span whileHover={{ x: -3 }} className="inline-flex">
                <ArrowLeft size={14} />
              </motion.span>
              Back
            </Link>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5, ease: premiumEase }}
            >
              <span className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-luxury-gold/60 mb-4">
                <Shield size={12} />
                Secure Portal
              </span>
              <h1 className="text-display-sm font-display text-luxury-cream">
                {mode === 'login' ? 'Welcome back' : 'Join the exclusive'}
              </h1>
              <p className="mt-3 text-sm text-luxury-silver/50 leading-relaxed">
                {mode === 'login'
                  ? 'Access your private concierge, saved collections, and bespoke preferences.'
                  : 'Create an account to access private viewings, curated collections, and personal concierge services.'}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: premiumEase }}
              >
                <AuthForm mode={mode} />
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-center text-sm text-luxury-silver/40"
          >
            {mode === 'login' ? "Don't have an account?" : 'Already a member?'}{' '}
            <motion.button
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              whileHover={{ color: '#f7e7ce' }}
              className="text-luxury-gold transition-colors underline underline-offset-4"
            >
              {mode === 'login' ? 'Create one' : 'Sign in'}
            </motion.button>
          </motion.p>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: premiumEase }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-luxury-black/60 via-transparent to-luxury-black/60 z-10" />
          <img
            src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=85"
            alt="Luxury automotive"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: premiumEase }}
          className="absolute bottom-12 left-12 z-20"
        >
          <motion.p
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-4xl font-display text-gradient-gold"
          >
            &ldquo;
          </motion.p>
          <p className="mt-2 text-sm text-white/50 max-w-xs italic leading-relaxed">
            Luxury is the seamless blend of craftsmanship and emotion.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
