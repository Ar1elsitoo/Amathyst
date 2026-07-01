'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Sparkles, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useMousePosition } from '@/hooks/use-mouse-position'
import { FloatingElement } from '@/components/ui/floating-element'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import Link from 'next/link'

const premiumEase = [0.25, 1, 0.5, 1] as const

const letterVariants = {
  hidden: { opacity: 0, y: 80, rotateX: -30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, ease: premiumEase, delay: 0.5 + i * 0.04 },
  }),
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mousePos = useMousePosition(containerRef)
  const { scrollY } = useScroll()

  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0])
  const heroScale = useTransform(scrollY, [0, 600], [1, 0.92])
  const imageParallaxX = useTransform(scrollY, [0, 800], [0, -60])
  const imageParallaxY = useTransform(scrollY, [0, 800], [0, 40])
  const contentY = useTransform(scrollY, [0, 500], [0, 80])
  const bgBlur = useTransform(scrollY, [0, 600], [0, 8])
  const bgBlurFilter = useTransform(bgBlur, (v) => `blur(${v}px)`)

  const title = "The Art of Automotive Excellence"
  const words = title.split(' ')

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{
          scale: heroScale,
          opacity: heroOpacity,
          x: imageParallaxX,
          y: imageParallaxY,
          filter: bgBlurFilter,
        }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/40 via-luxury-black/20 to-luxury-black z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/60 via-transparent to-luxury-black/60 z-10" />
        <div className="noise-overlay absolute inset-0 z-[3]" />
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=85"
          alt="Luxury automotive excellence"
          className="w-full h-full object-cover transition-transform duration-200 ease-out"
          style={{
            transform: `perspective(1200px) rotateY(${mousePos.normalizedX * 1.5}deg) rotateX(${-mousePos.normalizedY * 1.5}deg) scale(1.1)`,
          }}
        />
      </motion.div>

      <div className="absolute inset-0 z-[2] shimmer-bg opacity-20" />

      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-luxury-black/60 to-transparent z-[2]" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-luxury-black via-luxury-black/80 to-transparent z-[2]" />

      {/* Floating decorative elements */}
      <FloatingElement className="top-[15%] right-[8%] z-[3] hidden lg:block" direction="up" speed={0.2} amplitude={25} delay={0.5}>
        <div className="w-16 h-16 border border-luxury-gold/10 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Sparkles size={20} className="text-luxury-gold/40" />
        </div>
      </FloatingElement>

      <FloatingElement className="top-[25%] left-[5%] z-[3] hidden lg:block" direction="down" speed={0.15} amplitude={20} delay={1}>
        <div className="w-3 h-3 rounded-full bg-luxury-gold/20" />
      </FloatingElement>

      <FloatingElement className="bottom-[30%] right-[12%] z-[3] hidden lg:block" direction="up" speed={0.25} amplitude={30} delay={0.8}>
        <div className="w-2 h-2 rounded-full bg-luxury-champagne/30" />
      </FloatingElement>

      <FloatingElement className="top-[40%] right-[20%] z-[3] hidden lg:block" direction="left" speed={0.1} amplitude={15} delay={1.5}>
        <div className="w-1 h-20 w-px bg-gradient-to-b from-transparent via-luxury-gold/10 to-transparent" />
      </FloatingElement>

      <div className="relative z-20 max-w-[1440px] mx-auto px-6 lg:px-12 w-full">
        <motion.div style={{ y: contentY }} className="max-w-4xl">
          <ScrollReveal delay={0.1}>
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-luxury-gold/80 mb-6 font-medium">
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-luxury-gold inline-block"
              />
              Bespoke Automotive Curators
            </span>
          </ScrollReveal>

          <h1 className="text-display-xl font-display text-luxury-cream leading-[0.85] overflow-hidden">
            {words.map((word, i) => (
              <span key={word} className="inline-block mr-[0.15em]">
                {word.split('').map((char, j) => (
                  <motion.span
                    key={`${i}-${j}`}
                    custom={i * 5 + j}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className={`inline-block ${word === 'Automotive' ? 'text-gradient' : ''}`}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <ScrollReveal delay={1.2} direction="up" distance={30}>
            <p className="mt-8 text-base lg:text-lg text-luxury-silver/60 max-w-xl leading-relaxed">
              Where engineering artistry meets uncompromising luxury.
              Curating the worlds most exceptional automobiles for those
              who demand nothing less than perfection.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={1.5} direction="up" distance={20}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/collection">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowUpRight size={16} />}
                >
                  Explore Collection
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="secondary" size="lg">
                  Private Enquiry
                </Button>
              </Link>
            </div>
          </ScrollReveal>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.6, ease: premiumEase }}
            className="mt-16 flex gap-8 lg:gap-16"
          >
            {[
              { label: 'Vehicles Curated', value: '350+' },
              { label: 'Global Partners', value: '24' },
              { label: 'Years Excellence', value: '30+' },
            ].map((stat) => (
              <div key={stat.label}>
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.2, duration: 0.4, ease: premiumEase }}
                  className="block text-2xl lg:text-3xl font-display text-luxury-cream"
                >
                  {stat.value}
                </motion.span>
                <span className="block text-xs text-luxury-silver/40 uppercase tracking-wider mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.6 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-luxury-silver/30">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={14} className="text-luxury-silver/30" />
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent z-10" />
    </section>
  )
}
