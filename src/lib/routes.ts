import landingPages from '@/data/landing-pages.json'

/** Single-segment paths that render inside the regular site chrome (header, footer, chat widget). */
const STATIC_PATHS = new Set([
  '/about',
  '/achievements',
  '/blog',
  '/business-offerings',
  '/buddies',
  '/classic',
  '/contact-us',
  '/faq',
  '/for-organizations',
  '/privacy-policy',
  '/team',
  '/terms-and-conditions',
  '/therapist',
  '/videos',
  ...landingPages.map((page) => `/${page.slug}`),
])

/** Buddy / therapist profiles live at the root (`/:slug`) and render without header or footer. */
export function isProfilePath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return path !== '/' && path.split('/').filter(Boolean).length === 1 && !STATIC_PATHS.has(path)
}
