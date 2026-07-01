'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { FloatingElement } from '@/components/ui/floating-element'
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useMemo } from 'react'

interface SectionPageProps {
  section: string
}

const sections: Record<string, { title: string; subtitle: string; description: string; image: string; gradient: string }> = {
  collection: {
    title: 'The Collection',
    subtitle: 'CURATED EXCELLENCE',
    description: 'An extraordinary assemblage of the world\'s finest automobiles. Each vehicle selected for its engineering prowess, design excellence, and undeniable presence.',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1400&q=85',
    gradient: 'from-luxury-black/60 via-luxury-black/30 to-luxury-black/80',
  },
  bespoke: {
    title: 'Bespoke',
    subtitle: 'YOUR VISION, CRAFTED',
    description: 'Commission a one-of-a-kind masterpiece tailored to your exact specifications. From hand-stitched leathers to custom carbon fibre, the possibilities are infinite.',
    image: 'https://images.unsplash.com/photo-1615233500064-c4c8c18d5d48?w=1400&q=85',
    gradient: 'from-luxury-black/60 via-luxury-black/30 to-luxury-black/80',
  },
  experience: {
    title: 'The Experience',
    subtitle: 'BEYOND THE DRIVE',
    description: 'Immerse yourself in a world of automotive passion. Private viewings, exclusive track days, and curated journeys designed for the true connoisseur.',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1400&q=85',
    gradient: 'from-luxury-black/60 via-luxury-black/30 to-luxury-black/80',
  },
  concierge: {
    title: 'Concierge',
    subtitle: 'AT YOUR SERVICE',
    description: 'Dedicated personal concierge, available around the clock. From vehicle sourcing to lifestyle management, we anticipate your every need.',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1400&q=85',
    gradient: 'from-luxury-black/60 via-luxury-black/30 to-luxury-black/80',
  },
  contact: {
    title: 'Private Enquiry',
    subtitle: 'WE AWAIT YOUR PLEASURE',
    description: 'Reach out to our dedicated team of automotive specialists. Whether for a private viewing, bespoke commission, or general enquiry, we are at your service.',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1400&q=85',
    gradient: 'from-luxury-black/60 via-luxury-black/30 to-luxury-black/80',
  },
}

const premiumEase = [0.25, 1, 0.5, 1] as const

export function SectionPage({ section }: SectionPageProps) {
  const data = sections[section] || sections.collection

  const contactInfo = useMemo(() => [
    { icon: <Mail size={14} />, label: 'Email', value: 'concierge@amathyst.com' },
    { icon: <Phone size={14} />, label: 'Phone', value: '+1 (888) 555-AMYS' },
    { icon: <MapPin size={14} />, label: 'Location', value: 'Beverly Hills, CA' },
  ], [])

  return (
    <div className="min-h-screen relative overflow-hidden">
      <FloatingElement className="top-[20%] right-[10%] z-0 hidden lg:block" direction="up" speed={0.15} amplitude={25}>
        <div className="w-32 h-32 rounded-full border border-luxury-gold/10" />
      </FloatingElement>
      <FloatingElement className="bottom-[25%] left-[8%] z-0 hidden lg:block" direction="down" speed={0.1} amplitude={30}>
        <div className="w-2 h-2 rounded-full bg-luxury-gold/20" />
      </FloatingElement>

      <div className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: premiumEase }}
          className="absolute inset-0"
        >
          <div className={cn('absolute inset-0 bg-gradient-to-b z-10', data.gradient)} />
          <img src={data.image} alt={data.title} className="w-full h-full object-cover" />
        </motion.div>

        <div className="absolute inset-0 z-20 flex items-end pb-16 lg:pb-24">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 w-full">
            <ScrollReveal>
              <span className="text-xs tracking-[0.3em] uppercase text-luxury-gold/70">{data.subtitle}</span>
              <h1 className="text-display-lg font-display text-luxury-cream mt-3">{data.title}</h1>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <section className="py-16 lg:py-24 relative z-10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <ScrollReveal direction="up">
              <p className="text-base lg:text-lg text-luxury-silver/60 leading-relaxed">
                {data.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href={section === 'contact' ? 'mailto:concierge@amathyst.com' : '/collection'}>
                  <Button variant="primary" size="lg" icon={<ArrowUpRight size={16} />}>
                    {section === 'contact' ? 'Send Message' : 'Explore Vehicles'}
                  </Button>
                </Link>
                <Link href={section === 'contact' ? 'tel:+1888555AMYS' : '/contact'}>
                  <Button variant="secondary" size="lg">
                    {section === 'contact' ? 'Call Us' : 'Enquire Now'}
                  </Button>
                </Link>
              </div>
            </ScrollReveal>

            {section === 'contact' && (
              <ScrollReveal direction="right" delay={0.2}>
                <div className="glass-panel rounded-sm p-8 space-y-6">
                  {contactInfo.map((item) => (
                    <motion.div
                      key={item.label}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-4 text-luxury-silver/60 hover:text-luxury-cream transition-colors"
                    >
                      <span className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-luxury-gold/60">
                        {item.icon}
                      </span>
                      <div>
                        <span className="block text-xs tracking-wider uppercase text-luxury-silver/40">{item.label}</span>
                        <span className="block text-sm mt-0.5">{item.value}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </ScrollReveal>
            )}

            {section !== 'contact' && (
              <ScrollReveal direction="right" delay={0.2}>
                <div className="glass-panel rounded-sm p-8">
                  <span className="text-xs tracking-[0.3em] uppercase text-luxury-gold/60">Coming Soon</span>
                  <p className="mt-4 text-sm text-luxury-silver/50 leading-relaxed">
                    This section is being curated with extraordinary care. 
                    Sign up for early access and exclusive previews.
                  </p>
                  <div className="mt-6 flex gap-3">
                    <Link href="/auth">
                      <Button variant="outline" size="sm">Notify Me</Button>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
