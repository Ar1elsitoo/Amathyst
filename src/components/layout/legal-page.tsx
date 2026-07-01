'use client'

import { ScrollReveal } from '@/components/ui/scroll-reveal'

interface LegalPageProps {
  title: string
  content: string[]
}

export function LegalPage({ title, content }: LegalPageProps) {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-[800px] mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <span className="text-xs tracking-[0.3em] uppercase text-luxury-gold/60">Legal</span>
          <h1 className="text-display-sm font-display text-luxury-cream mt-3 mb-10">{title}</h1>
        </ScrollReveal>
        <div className="space-y-6">
          {content.map((paragraph, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <p className="text-sm text-luxury-silver/60 leading-relaxed">{paragraph}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}
