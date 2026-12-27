import { lazy } from 'react'

// The pages that belong to the design alone. The inner pages are in `src/pages`.
export const HomeDesign = lazy(() => import('@/professional/ProfessionalPage'))
export const BuddiesDesign = lazy(() => import('@/professional/BuddiesPage'))
export const TherapistsDesign = lazy(() => import('@/professional/TherapistsPage'))
export const ProfileDesign = lazy(() => import('@/professional/ProfilePage'))
