import type { BuddyProfile, Profile, TherapistProfile } from '@/lib/types'
import buddiesJson from './buddies.json'
import therapistsJson from './therapists.json'

export const buddies = buddiesJson as BuddyProfile[]
export const therapists = therapistsJson as TherapistProfile[]

const profilesBySlug = new Map<string, Profile>(
  [...buddies, ...therapists].map((profile) => [profile.slug, profile]),
)

export const findProfile = (slug: string) => profilesBySlug.get(slug)
