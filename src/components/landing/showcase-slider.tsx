'use client'

import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { showcaseItems } from './showcase-data'
import { cn } from '@/lib/utils'
import { ChevronLeft, ChevronRight, ArrowUpRight, Eye } from 'lucide-react'
import { ScrollReveal, StaggerReveal, RevealItem } from '@/components/ui/scroll-reveal'
import { FloatingElement } from '@/components/ui/floating-element'
import { ImageWithFallback } from '@/components/ui/image-with-fallback'

const springTransition = {
  type: 'spring',
  stiffness: 120,
  damping: 25,
  mass: 0.8,
}

const premiumEase = [0.25, 1, 0.5, 1] as const

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouse = useCallback((e: React.MouseEvent) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.setProperty('--rx', `${y * -8}deg`)
    card.style.setProperty('--ry', `${x * 8}deg`)
  }, [])

  const handleLeave = useCallback(() => {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className={cn('preserve-3d perspective-1000', className)}
      style={{
        transform: 'rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
        transition: 'transform 0.15s ease-out',
      }}
    >
      {children}
    </div>
  )
}

export function ShowcaseSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const constraintsRef = useRef<HTMLDivElement>(null)

  const active = showcaseItems[activeIndex]

  const goTo = useCallback((index: number) => setActiveIndex(index), [])
  const goNext = useCallback(() => setActiveIndex((prev) => (prev + 1) % showcaseItems.length), [])
  const goPrev = useCallback(() => setActiveIndex((prev) => (prev - 1 + showcaseItems.length) % showcaseItems.length), [])

  return (
    <section className="relative min-h-screen py-24 lg:py-32 overflow-hidden" ref={constraintsRef}>
      <FloatingElement className="top-[10%] left-[3%] z-0 hidden lg:block" direction="down" speed={0.1} amplitude={40} delay={0}>
        <div className="w-64 h-64 rounded-full border border-luxury-gold/5" />
      </FloatingElement>
      <FloatingElement className="bottom-[15%] right-[5%] z-0 hidden lg:block" direction="up" speed={0.15} amplitude={30} delay={1}>
        <div className="w-40 h-40 rounded-full border border-white/5" />
      </FloatingElement>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        <ScrollReveal className="mb-16 lg:mb-20">
          <motion.div
            whileHover={{ x: 5 }}
            transition={{ duration: 0.3, ease: premiumEase }}
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-luxury-gold/60">
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-1 rounded-full bg-luxury-gold inline-block"
              />
              The Collection
            </span>
          </motion.div>
          <h2 className="mt-4 text-display-md font-display text-luxury-cream">
            Crafted for the
            <br />
            <span className="text-gradient-gold">discerning few</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          <motion.div
            layout
            transition={springTransition}
            className="lg:col-span-7 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.95, rotateY: -5 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 1.02, rotateY: 5 }}
                transition={{ duration: 0.6, ease: premiumEase }}
              >
                <TiltCard>
                  <div
                    className="relative aspect-[4/3] lg:aspect-[16/10] overflow-hidden group cursor-pointer gold-glow"
                    onClick={() => window.open(`/collection/${active.id}`, '_self')}
                  >
                    <div className={cn(
                      'absolute inset-0 bg-gradient-to-br z-10 transition-opacity duration-700',
                      active.gradient
                    )} />
                    <ImageWithFallback
                      src={active.image}
                      alt={active.title}
                      className="absolute inset-0 w-full h-full"
                    />
                    <div className="absolute inset-0 z-20 p-8 lg:p-12 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-xs tracking-[0.3em] uppercase text-luxury-gold/80"
                        >
                          {active.subtitle}
                        </motion.span>
                        <motion.div
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="hidden lg:flex items-center gap-2 text-white/60 text-sm"
                        >
                          <span>{activeIndex + 1}</span>
                          <span className="w-8 h-px bg-white/30" />
                          <span>{showcaseItems.length}</span>
                        </motion.div>
                      </div>
                      <div>
                        <motion.h3
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-4xl lg:text-6xl font-display text-white mt-2"
                        >
                          {active.title}
                        </motion.h3>
                        <motion.p
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                          className="mt-4 text-sm lg:text-base text-white/60 max-w-lg leading-relaxed line-clamp-2"
                        >
                          {active.description}
                        </motion.p>
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="flex flex-wrap gap-3 mt-6"
                        >
                          {active.tags.map((tag, i) => (
                            <motion.span
                              key={tag}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.3 + i * 0.05 }}
                              className="px-3 py-1.5 text-xs tracking-wider uppercase border border-white/15 text-white/70 rounded-full"
                            >
                              {tag}
                            </motion.span>
                          ))}
                        </motion.div>
                      </div>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="absolute top-8 right-8 z-20 w-10 h-10 rounded-full bg-luxury-gold/20 backdrop-blur-sm border border-luxury-gold/30 flex items-center justify-center"
                    >
                      <ArrowUpRight size={16} className="text-luxury-gold" />
                    </motion.div>
                  </div>
                </TiltCard>
              </motion.div>
            </AnimatePresence>

            <StaggerReveal className="grid grid-cols-3 gap-4 mt-4">
              {active.stats.map((stat) => (
                <RevealItem key={stat.label}>
                  <motion.div
                    whileHover={{ y: -2, borderColor: 'rgba(212, 175, 55, 0.3)' }}
                    className="glass-panel rounded-sm px-4 py-3 border border-transparent transition-colors duration-300"
                  >
                    <span className="block text-xs text-luxury-silver/50 uppercase tracking-wider">{stat.label}</span>
                    <span className="block text-sm lg:text-base font-medium text-luxury-cream mt-0.5">{stat.value}</span>
                  </motion.div>
                </RevealItem>
              ))}
            </StaggerReveal>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <ScrollReveal direction="right" distance={20}>
              <motion.div
                layout
                transition={springTransition}
                whileHover={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}
                className="glass-panel rounded-sm p-6 flex items-center justify-between border border-transparent transition-colors duration-300"
              >
                <div>
                  <span className="text-xs tracking-[0.2em] uppercase text-luxury-silver/40">Curated</span>
                  <p className="text-sm text-luxury-cream/80 mt-1">Exclusive automotive masterpieces</p>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    onClick={goPrev}
                    whileHover={{ scale: 1.1, borderColor: 'rgba(255,255,255,0.3)' }}
                    whileTap={{ scale: 0.9 }}
                    className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all duration-300"
                  >
                    <ChevronLeft size={16} />
                  </motion.button>
                  <motion.button
                    onClick={goNext}
                    whileHover={{ scale: 1.1, borderColor: 'rgba(255,255,255,0.3)' }}
                    whileTap={{ scale: 0.9 }}
                    className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all duration-300"
                  >
                    <ChevronRight size={16} />
                  </motion.button>
                </div>
              </motion.div>
            </ScrollReveal>

            <div className="grid grid-cols-2 gap-4 flex-1">
              {showcaseItems.map((item, index) => (
                <ScrollReveal key={item.id} delay={index * 0.05} direction="right" distance={15}>
                  <TiltCard>
                    <motion.button
                      layout
                      transition={{ ...springTransition, delay: index * 0.03 }}
                      onClick={() => goTo(index)}
                      onMouseEnter={() => setHoveredCard(item.id)}
                      onMouseLeave={() => setHoveredCard(null)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={cn(
                        'relative aspect-[4/3] overflow-hidden group rounded-sm w-full text-left',
                        'border transition-all duration-500 premium-transition',
                        activeIndex === index
                          ? 'border-luxury-gold/50 shadow-lg shadow-luxury-gold/5 gold-glow'
                          : 'border-white/5 hover:border-white/20'
                      )}
                    >
                      <div className={cn(
                        'absolute inset-0 bg-gradient-to-br z-10 transition-opacity duration-500',
                        item.gradient,
                        activeIndex === index ? 'opacity-40' : 'opacity-70 group-hover:opacity-40'
                      )} />
                      <ImageWithFallback
                        src={item.image}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full"
                      />
                      <div className="absolute inset-0 z-20 p-4 flex flex-col justify-end items-start">
                        <motion.span
                          animate={activeIndex === index ? { color: '#d4af37' } : {}}
                          className={cn(
                            'text-xs tracking-wider uppercase font-medium transition-all duration-500',
                            activeIndex === index ? 'text-luxury-gold' : 'text-white/70'
                          )}
                        >
                          {item.title}
                        </motion.span>
                        <span className="text-[10px] text-white/40 uppercase tracking-wider mt-0.5">
                          {item.subtitle}
                        </span>
                      </div>

                      {activeIndex === index && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute top-3 right-3 z-20"
                          transition={springTransition}
                        >
                          <span className="flex items-center gap-1 text-[10px] text-luxury-gold uppercase tracking-wider">
                            <Eye size={10} />
                            Viewing
                          </span>
                        </motion.div>
                      )}

                      <AnimatePresence>
                        {hoveredCard === item.id && activeIndex !== index && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-luxury-gold/5 z-15"
                          />
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
