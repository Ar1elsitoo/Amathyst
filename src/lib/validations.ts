import { z } from 'zod'

const xssPattern = /[<>"'&]/

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long')
    .refine((val) => !xssPattern.test(val), 'Invalid characters detected'),
  email: z.string().email('Invalid email address'),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || /^\+?[\d\s-()]{7,15}$/.test(val), 'Invalid phone number'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message is too long')
    .refine((val) => !xssPattern.test(val), 'Invalid characters detected'),
})

export const authSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long')
    .regex(/[A-Z]/, 'Password must contain an uppercase letter')
    .regex(/[a-z]/, 'Password must contain a lowercase letter')
    .regex(/[0-9]/, 'Password must contain a number'),
})

export const inquirySchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .max(50)
    .refine((val) => !xssPattern.test(val), 'Invalid characters detected'),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(50)
    .refine((val) => !xssPattern.test(val), 'Invalid characters detected'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^\+?[\d\s-()]{7,15}$/, 'Invalid phone number'),
  vehicleId: z.string().uuid('Invalid vehicle selection'),
  preferredDate: z.string().optional(),
  notes: z
    .string()
    .max(2000)
    .refine((val) => !xssPattern.test(val), 'Invalid characters detected')
    .optional(),
})

export type ContactInput = z.infer<typeof contactSchema>
export type AuthInput = z.infer<typeof authSchema>
export type InquiryInput = z.infer<typeof inquirySchema>
