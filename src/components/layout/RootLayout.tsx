import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router'
import { LoaderCircle } from 'lucide-react'
import { Toaster } from 'sonner'
import Seo from '@/components/common/Seo'
import { useScrollToLocation } from '@/hooks/useScrollToLocation'
import { isProfilePath } from '@/lib/routes'
import Footer from './Footer'
import Header from './Header'
import WhatsAppWidget from './WhatsAppWidget'

function PageLoader() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-slate-50">
      <LoaderCircle className="w-10 h-10 animate-spin text-[#0073B1]" />
    </div>
  )
}

export default function RootLayout() {
  const { pathname } = useLocation()
  const isProfile = isProfilePath(pathname)
  useScrollToLocation()

  return (
    <div className="min-h-screen flex flex-col">
      <Seo />
      {!isProfile && <Header />}
      <main className={isProfile ? 'flex-1' : 'flex-1 pt-[64px] md:pt-[72px]'}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      {!isProfile && <Footer />}
      {!isProfile && <WhatsAppWidget />}
      <Toaster />
    </div>
  )
}
