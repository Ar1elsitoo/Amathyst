import type { ShowcaseItem } from '@/types'

export const showcaseItems: ShowcaseItem[] = [
  {
    id: 'phantom',
    title: 'Phantom',
    subtitle: 'Ultimate Luxury',
    description: 'Where handcrafted artistry meets engineering perfection. A sanctuary on wheels, designed for those who accept nothing less than extraordinary.',
    image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=1200&q=80',
    gradient: 'from-[#1a1a2e] via-[#16213e] to-[#0f3460]',
    tags: ['V12', 'Handbuilt', 'Bespoke Interior'],
    stats: [
      { label: 'Engine', value: '6.75L V12' },
      { label: '0-60 mph', value: '4.8s' },
      { label: 'Top Speed', value: '155 mph' },
    ],
  },
  {
    id: 'chiron',
    title: 'Chiron',
    subtitle: 'Hyper Sports',
    description: '1,500 horsepower distilled into automotive art. The pinnacle of speed, luxury, and engineering obsession.',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80',
    gradient: 'from-[#2d0a0a] via-[#4a0e0e] to-[#1a0a0a]',
    tags: ['Quad-Turbo W16', '1,500 HP', 'Limited'],
    stats: [
      { label: 'Engine', value: '8.0L W16' },
      { label: '0-60 mph', value: '2.3s' },
      { label: 'Top Speed', value: '261 mph' },
    ],
  },
  {
    id: 'sian',
    title: 'Sian FKP 37',
    subtitle: 'Hybrid V12',
    description: 'Lamborghinis first hybrid hypercar. A visionary masterpiece that harnesses electrification without compromising the visceral soul of a V12.',
    image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=1200&q=80',
    gradient: 'from-[#1a0a00] via-[#2d1500] to-[#4a2000]',
    tags: ['Hybrid V12', 'Supercapacitor', '63 Units'],
    stats: [
      { label: 'Engine', value: '6.5L V12' },
      { label: '0-60 mph', value: '2.8s' },
      { label: 'Top Speed', value: '218 mph' },
    ],
  },
  {
    id: 'maybach',
    title: 'Maybach',
    subtitle: 'Haute Couture',
    description: 'A limousine that transcends transportation. Every surface tells a story of meticulous craftsmanship and uncompromising elegance.',
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293b24?w=1200&q=80',
    gradient: 'from-[#0a0a1a] via-[#0a0a2e] to-[#0f0f3a]',
    tags: ['V12 Biturbo', 'Chauffeur Mode', 'Executive Lounge'],
    stats: [
      { label: 'Engine', value: '6.0L V12' },
      { label: '0-60 mph', value: '4.5s' },
      { label: 'Top Speed', value: '155 mph' },
    ],
  },
  {
    id: 'regera',
    title: 'Regera',
    subtitle: 'Koenigsegg Direct Drive',
    description: 'The worlds first 2,000 hp series-produced hybrid megacar. No gearbox, no compromise. Pure engineering rebellion.',
    image: 'https://images.unsplash.com/photo-1627453767395-d47a1a5e5b5f?w=1200&q=80',
    gradient: 'from-[#001a1a] via-[#002d2d] to-[#001010]',
    tags: ['KDD', '2,000 HP', 'Freevalve'],
    stats: [
      { label: 'Engine', value: '5.0L V8 Twin-Turbo' },
      { label: '0-60 mph', value: '2.7s' },
      { label: 'Top Speed', value: '255 mph' },
    ],
  },
]
