import { lazy } from 'react'

// The redesigned pages. Everything else renders inside `RootLayout`.
export const HomeDesign = lazy(() => import('@/professional/ProfessionalPage'))
export const ProfileDesign = lazy(() => import('@/professional/ProfilePage'))
