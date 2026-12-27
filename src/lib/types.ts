import type { LucideIcon } from 'lucide-react'

export interface BuddyProfile {
  id: string
  role: 'buddy'
  full_name: string
  short_bio: string
  avatar_url: string | null
  tags: string[]
  expertise: string[]
  about_experience: string | null
  languages: string[]
  slug: string
  rating: number
  sessionsCompleted: number
  pricing_45_min: number
  is_online: boolean
}

export interface TherapistProfile {
  id: string
  role: 'therapist'
  full_name: string
  short_bio: string
  avatar_url: string | null
  qualifications: string[]
  tags: string[]
  languages: string[]
  expertise: string[]
  specialties: string[]
  slug: string
  experience_years: number
  experienceYears: string
  experienceLabel: string
  sessionsCount: string
  sessionsLabel: string
  sessionsCompleted: number
  badge?: string | null
  highlights?: string[]
  title: string
  price: number
  pricing_45_min: number
  chat_session_rate: number
  call_session_rate: number
  video_session_rate: number
  about_experience: string | null
  is_online: boolean
}

export type Profile = BuddyProfile | TherapistProfile

export interface Faq {
  question: string
  answer: string
}

export interface LandingPageData {
  slug: string
  breadcrumb: string
  badge: string
  title: string
  overview: string
  articles: { heading: string; paragraphs: string[]; bullets: string[] }[]
  audience: string[]
  faqs: Faq[]
  related: { href: string; title: string; description: string }[]
}

export interface VideoStory {
  slug: string
  videoUrl: string
  thumbnailUrl: string
  title: string
  quote: string
  description: string
}

export interface CallToAction {
  label: string
  href: string
}

export interface OrgFeature {
  icon: LucideIcon
  title: string
  description: string
  colorClass: string
  bgClass: string
}
