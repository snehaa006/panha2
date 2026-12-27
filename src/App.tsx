import { lazy, Suspense } from 'react'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router'
import RootLayout from '@/components/layout/RootLayout'
import { BuddiesDesign, HomeDesign, TherapistsDesign } from '@/design'

const AboutPage = lazy(() => import('@/pages/AboutPage'))
const AchievementsPage = lazy(() => import('@/pages/AchievementsPage'))
const BlogPage = lazy(() => import('@/pages/BlogPage'))
const BusinessOfferingsPage = lazy(() => import('@/pages/BusinessOfferingsPage'))
const CityPage = lazy(() => import('@/pages/CityPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const FactsPage = lazy(() => import('@/pages/FactsPage'))
const FaqPage = lazy(() => import('@/pages/FaqPage'))
const HomePage = lazy(() => import('@/pages/HomePage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const OrganizationPage = lazy(() => import('@/pages/OrganizationPage'))
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'))
const SlugPage = lazy(() => import('@/pages/SlugPage'))
const TeamPage = lazy(() => import('@/pages/TeamPage'))
const TermsPage = lazy(() => import('@/pages/TermsPage'))
const VideoPage = lazy(() => import('@/pages/VideoPage'))
const VideosPage = lazy(() => import('@/pages/VideosPage'))

const router = createBrowserRouter([
  {
    element: (
      <Suspense>
        <Outlet />
      </Suspense>
    ),
    children: [
      { index: true, element: <HomeDesign /> },
      { path: 'buddies', element: <BuddiesDesign /> },
      { path: 'therapist', element: <TherapistsDesign /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'about/facts', element: <FactsPage /> },
      { path: 'achievements', element: <AchievementsPage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'business-offerings', element: <BusinessOfferingsPage /> },
      { path: 'contact-us', element: <ContactPage /> },
      { path: 'faq', element: <FaqPage /> },
      { path: 'for-organizations', element: <OrganizationPage /> },
      { path: 'privacy-policy', element: <PrivacyPage /> },
      { path: 'team', element: <TeamPage /> },
      { path: 'terms-and-conditions', element: <TermsPage /> },
      { path: 'videos', element: <VideosPage /> },
      // Dynamic routes, all resolved from src/data
      { path: 'for-organizations/:segment', element: <OrganizationPage /> },
      { path: 'counselling-in/:city', element: <CityPage /> },
      { path: 'videos/:slug', element: <VideoPage /> },
      { path: ':slug', element: <SlugPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  // The previous home page, a one-to-one copy of the live site, in its old frame.
  {
    element: <RootLayout />,
    children: [{ path: 'classic', element: <HomePage /> }],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
