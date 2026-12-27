import { useParams } from 'react-router'
import { findLandingPage } from '@/data/landing'
import LandingPage from '@/pages/LandingPage'
import NotFoundPage from '@/pages/NotFoundPage'

/** `/counselling-in/:city` */
export default function CityPage() {
  const { city = '' } = useParams()
  const page = findLandingPage(`counselling-in/${city}`)
  return page ? <LandingPage key={city} page={page} /> : <NotFoundPage />
}
