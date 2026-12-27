import type { ComponentType } from 'react'
import { useParams } from 'react-router'
import NotFoundPage from '@/pages/NotFoundPage'
import CoachingPage from './CoachingPage'
import CollegesPage from './CollegesPage'
import CorporatesPage from './CorporatesPage'
import GovernmentPage from './GovernmentPage'
import NgosPage from './NgosPage'
import PartnersPage from './PartnersPage'
import SchoolsPage from './SchoolsPage'

const segmentPages = new Map<string, ComponentType>([
  ['coaching', CoachingPage],
  ['colleges', CollegesPage],
  ['corporates', CorporatesPage],
  ['government', GovernmentPage],
  ['ngos', NgosPage],
  ['partners', PartnersPage],
  ['schools', SchoolsPage],
])

/** `/for-organizations/:segment` */
export default function OrganizationPage() {
  const { segment = '' } = useParams()
  const SegmentPage = segmentPages.get(segment) ?? NotFoundPage
  return <SegmentPage key={segment} />
}
