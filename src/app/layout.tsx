import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import dynamic from 'next/dynamic'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'sans-serif'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  preload: true,
  fallback: ['Georgia', 'serif'],
})

const LayoutClient = dynamic(
  () => import('@/components/layout/layout-client').then((m) => m.LayoutClient),
  { ssr: false }
)

export const metadata: Metadata = {
  title: {
    default: 'Amathyst — Bespoke Automotive Excellence',
    template: '%s | Amathyst',
  },
  description: 'Where engineering artistry meets uncompromising luxury. Curating the world\'s most exceptional automobiles.',
  keywords: ['luxury cars', 'hypercar', 'bespoke automotive', 'exotic cars', 'Amathyst'],
  authors: [{ name: 'Amathyst' }],
  creator: 'Amathyst',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Amathyst',
    title: 'Amathyst — Bespoke Automotive Excellence',
    description: 'Where engineering artistry meets uncompromising luxury.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amathyst — Bespoke Automotive Excellence',
    description: 'Where engineering artistry meets uncompromising luxury.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✦</text></svg>" />
      </head>
      <body className="min-h-screen bg-luxury-black text-luxury-cream antialiased font-body">
        <LayoutClient>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </LayoutClient>
      </body>
    </html>
  )
}
