import { useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import SiteLink from '@/shared/SiteLink'
import { whatsapp } from '@/shared/content'

/** Folds down to its icon while the reader scrolls on, and opens again on the way back up. */
export default function WhatsAppPill() {
  const { scrollY } = useScroll()
  const [isFolded, setIsFolded] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0
    if (Math.abs(y - previous) > 4) setIsFolded(y > previous && y > 200)
  })

  return (
    <SiteLink
      className={`pr-whatsapp ${isFolded ? 'is-folded' : ''}`}
      href={whatsapp.href}
      aria-label={whatsapp.label}
    >
      <span className="pr-whatsapp-text">
        <span>
          {whatsapp.title}
          <small>{whatsapp.note}</small>
        </span>
      </span>
      <i aria-hidden="true">
        <span className="icon-[simple-icons--whatsapp]" />
      </i>
    </SiteLink>
  )
}
