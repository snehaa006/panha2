import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Button } from '@/components/ui/button'
import { photo } from '@/shared/images'
import SiteLink from '@/shared/SiteLink'
import { buddies } from '@/shared/content'

/**
 * A register of buddies with one entry open at a time.
 *
 * Resting the pointer on a row opens it. Every open row has the same height and opens at the speed the
 * previous one closes, so the list keeps its length and the row under the pointer never slips away.
 */
export default function Buddies() {
  const [open, setOpen] = useState(0)
  const rest = useRef(0)
  useEffect(() => () => clearTimeout(rest.current), [])

  const openAfterRest = (event: PointerEvent, index: number) => {
    clearTimeout(rest.current)
    if (event.pointerType === 'mouse') rest.current = window.setTimeout(setOpen, 80, index)
  }

  return (
    <section className="pr-section pr-wrap">
      <header className="pr-heading-row">
        <h2>{buddies.title}</h2>
        <SiteLink className="pr-link" href={buddies.viewAll.href}>
          {buddies.viewAll.label}
        </SiteLink>
      </header>
      <ul className="pr-register" onPointerLeave={() => clearTimeout(rest.current)}>
        {buddies.items.map((buddy, index) => {
          const isOpen = index === open
          return (
            <li
              key={buddy.slug}
              className={isOpen ? 'is-open' : ''}
              onPointerMove={(event) => openAfterRest(event, index)}
            >
              <img src={photo(`buddy-${buddy.slug}`)} alt={buddy.alt} loading="lazy" />
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`pr-buddy-${buddy.slug}`}
                  onClick={() => setOpen(index)}
                >
                  {buddy.name}
                </button>
              </h3>
              <p className="pr-role">
                {buddy.role} <span className="pr-live">{buddy.status}</span>
              </p>
              <div id={`pr-buddy-${buddy.slug}`} className="pr-entry" inert={!isOpen}>
                <div>
                  <p>{buddy.bio}</p>
                  <div className="pr-actions">
                    <Button asChild className="pr-btn pr-btn-light">
                      <SiteLink href={buddy.talk.href}>{buddy.talk.label}</SiteLink>
                    </Button>
                    <SiteLink className="pr-link" href={buddy.profile.href}>
                      {buddy.profile.label}
                    </SiteLink>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
