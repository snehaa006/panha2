import type { ReactNode } from 'react'
import { Toaster } from 'sonner'
import Seo from '@/components/common/Seo'
import { useBodyClass } from '@/hooks/useBodyClass'
import { useScrollToLocation } from '@/hooks/useScrollToLocation'
import '../professional.css'
import Footer from './Footer'
import Header from './Header'
import WhatsAppPill from './WhatsAppPill'

/** What surrounds every full page of this design. */
export default function Shell({ current, children }: { current?: string; children: ReactNode }) {
  useScrollToLocation()
  useBodyClass('pr-body')
  return (
    <div className="pr">
      <Seo />
      <Toaster />
      <Header current={current} />
      <main>{children}</main>
      <Footer />
      <WhatsAppPill />
    </div>
  )
}
