import { useParams } from 'react-router'
import { findLandingPage } from '@/data/landing'
import { findProfile } from '@/data/profiles'
import { ProfileDesign } from '@/design'
import LandingPage from '@/pages/LandingPage'
import NotFoundPage from '@/pages/NotFoundPage'

/** `/:slug` is either a support topic (`/anxiety-support`) or a person's profile (`/priyanshi`). */
export default function SlugPage() {
  const { slug = '' } = useParams()
  const page = findLandingPage(slug)
  if (page) return <LandingPage key={slug} page={page} />
  const profile = findProfile(slug)
  if (profile) return <ProfileDesign key={slug} profile={profile} />
  return <NotFoundPage />
}
