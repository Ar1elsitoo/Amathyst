'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const footerLinks = [
  {
    title: 'Collection',
    links: [
      { label: 'Hypercars', href: '/collection/hypercars' },
      { label: 'Grand Tourers', href: '/collection/grand-tourers' },
      { label: 'Luxury Sedans', href: '/collection/sedans' },
      { label: 'Bespoke SUV', href: '/collection/suv' },
    ],
  },
  {
    title: 'Experience',
    links: [
      { label: 'Private Viewings', href: '/experience/viewings' },
      { label: 'Test Drive', href: '/experience/test-drive' },
      { label: 'Events', href: '/experience/events' },
      { label: 'Concierge', href: '/experience/concierge' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export function Footer() {
  const [year, setYear] = useState('2024')

  useEffect(() => {
    setYear(String(new Date().getFullYear()))
  }, [])

  return (
    <footer className="relative border-t border-white/5 bg-luxury-black">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/">
              <span className="text-2xl font-display font-bold tracking-[0.15em] text-gradient-gold">
                AMATHYST
              </span>
            </Link>
            <p className="mt-4 text-sm text-luxury-silver/50 leading-relaxed max-w-xs">
              Redefining automotive excellence. Curated for those who demand the extraordinary.
            </p>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs tracking-[0.2em] uppercase text-luxury-gold/60 mb-4 font-medium">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-luxury-silver/60 hover:text-luxury-cream transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-4">
          <p className="text-xs text-luxury-silver/40">
            &copy; {year} Amathyst. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-luxury-silver/40 hover:text-luxury-silver/60 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-xs text-luxury-silver/40 hover:text-luxury-silver/60 transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="text-xs text-luxury-silver/40 hover:text-luxury-silver/60 transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
