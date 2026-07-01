export interface Vehicle {
  id: string
  make: string
  model: string
  year: number
  price: number
  images: string[]
  description: string
  specs: VehicleSpecs
  featured: boolean
  category: VehicleCategory
  createdAt: string
}

export interface VehicleSpecs {
  engine: string
  horsepower: number
  topSpeed: number
  acceleration: number
  range?: number
}

export type VehicleCategory = 'hypercar' | 'luxury-sedan' | 'suv' | 'grand-tourer' | 'electric'

export interface UserProfile {
  id: string
  email: string
  firstName?: string
  lastName?: string
  phone?: string
  role: 'client' | 'admin'
  createdAt: string
}

export interface Inquiry {
  id: string
  userId?: string
  firstName: string
  lastName: string
  email: string
  phone: string
  vehicleId: string
  preferredDate?: string
  notes?: string
  status: 'pending' | 'contacted' | 'completed'
  createdAt: string
}

export interface NavLink {
  label: string
  href: string
  isExternal?: boolean
}

export interface ShowcaseItem {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  gradient: string
  tags: string[]
  stats: { label: string; value: string }[]
}
