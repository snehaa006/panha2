import type { LandingPageData } from '@/lib/types'
import landingPagesJson from './landing-pages.json'

const landingPages: LandingPageData[] = landingPagesJson

/** Look up a support topic (`anxiety-support`) or city page (`counselling-in/mumbai`). */
export const findLandingPage = (slug: string) => landingPages.find((page) => page.slug === slug)
