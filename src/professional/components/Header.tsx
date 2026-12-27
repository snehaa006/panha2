import { useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu } from 'lucide-react'
import { useLocation } from 'react-router'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import logo from '@/shared/images/logo.svg'
import SiteLink from '@/shared/SiteLink'
import { download, nav } from '@/shared/content'

interface HeaderProps {
  /** Label of the menu entry this page belongs to. */
  current?: string
}

export default function Header({ current = 'Home' }: HeaderProps) {
  const { pathname } = useLocation()
  const getAriaCurrent = (link: (typeof nav)[number]) =>
    link.label === current ? (link.href.endsWith(pathname) ? 'page' : true) : undefined
  const { scrollY } = useScroll()
  const [isTucked, setIsTucked] = useState(false)

  // Step aside while reading down the page, come back on the way up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0
    if (Math.abs(y - previous) > 4) setIsTucked(y > previous && y > window.innerHeight)
  })

  return (
    <header className={`pr-header ${isTucked ? 'is-tucked' : ''}`}>
      <SiteLink className="pr-logo" href="https://www.panhacare.com/">
        <img src={logo} alt="Panha logo" width={26} height={30} />
        Panha
      </SiteLink>
      <nav aria-label="Main" className="pr-nav">
        {nav.map((link) => (
          <SiteLink key={link.label} href={link.href} aria-current={getAriaCurrent(link)}>
            {link.label}
          </SiteLink>
        ))}
      </nav>
      <Button asChild className="pr-btn pr-btn-small">
        <SiteLink href={download.href}>{download.label}</SiteLink>
      </Button>
      <Sheet>
        <SheetTrigger className="pr-menu-button" aria-label="Menu">
          <Menu size="1.5rem" strokeWidth={1.8} />
        </SheetTrigger>
        <SheetContent side="top" className="pr pr-sheet">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Main</SheetDescription>
          <nav aria-label="Main">
            {nav.map((link) => (
              <SiteLink key={link.label} href={link.href}>
                {link.label}
              </SiteLink>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}
