import type { ReactNode } from 'react'
import { Toaster } from 'sonner'
import Seo from '@/components/common/Seo'
import { useBodyClass } from '@/hooks/useBodyClass'
import { useScrollToLocation } from '@/hooks/useScrollToLocation'
import '../professional.css'
import Footer from './Footer'
import Header from './Header'
import WhatsAppPill from './WhatsAppPill'

interface ShellProps {
  /** Label of the menu entry the page belongs to. */
  current?: string
  className?: string
  /** Profiles end in their own small print instead. */
  hasFooter?: boolean
  children: ReactNode
}

/** What surrounds every page of this design. */
export default function Shell({ current, className = '', hasFooter = true, children }: ShellProps) {
  useScrollToLocation()
  useBodyClass('pr-body')
  return (
    <div className={`pr ${className}`}>
      <Seo />
      <Toaster />
      <Header current={current} />
      <main>{children}</main>
      {hasFooter && <Footer />}
      {hasFooter && <WhatsAppPill />}
    </div>
  )
}
