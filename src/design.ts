import { lazy } from 'react'

// The redesigned pages. Everything else renders inside `RootLayout`.
export const HomeDesign = lazy(() => import('@/professional/ProfessionalPage'))
export const BuddiesDesign = lazy(() => import('@/professional/BuddiesPage'))
export const TherapistsDesign = lazy(() => import('@/professional/TherapistsPage'))
export const ProfileDesign = lazy(() => import('@/professional/ProfilePage'))
