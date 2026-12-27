import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { Toaster } from 'sonner'
import Seo from '@/components/common/Seo'
import { useScrollToLocation } from '@/hooks/useScrollToLocation'
import Footer from './Footer'
import Header from './Header'
import WhatsAppWidget from './WhatsAppWidget'

/** The frame of the previous home page, `/classic`. Every other page brings the frame of its design. */
export default function RootLayout() {
  useScrollToLocation()
  return (
    <div className="min-h-screen flex flex-col">
      <Seo />
      <Header />
      <main className="flex-1 pt-[64px] md:pt-[72px]">
        <Suspense>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppWidget />
      <Toaster />
    </div>
  )
}
