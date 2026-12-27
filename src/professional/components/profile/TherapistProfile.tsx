import { useState } from 'react'
import { ArrowDown, ArrowRight, Check } from 'lucide-react'
import { BookingDialog } from '@/components/booking/BookingDialog'
import { Button } from '@/components/ui/button'
import type { TherapistProfile as Therapist } from '@/lib/types'
import { getTherapistCopy } from '@/profile/content'
import SiteLink from '@/shared/SiteLink'
import { scene } from '../../assets'
import Farewell from './Farewell'
import Questions from './Questions'
import Welcome from './Welcome'

/** Specialties listed before the rest folds behind a "+N more". */
const VISIBLE_SPECIALTIES = 6

export default function TherapistProfile({ profile }: { profile: Therapist }) {
  const copy = getTherapistCopy(profile)
  const [areAllShown, setAreAllShown] = useState(false)
  const [openQuestion, setOpenQuestion] = useState('')
  const specialties = areAllShown ? copy.specialties : copy.specialties.slice(0, VISIBLE_SPECIALTIES)
  const hiddenCount = copy.specialties.length - specialties.length
  const { honours, degree } = copy.credentials

  const booking = { therapist: profile, initialSessionType: 'audio_call', className: 'pr bk' } as const

  const showHowTherapyWorks = () => {
    setOpenQuestion(copy.faq.items[0].q)
    document.getElementById('therapy-faq')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Welcome copy={copy}>
        <ul className="pr-specialties">
          {specialties.map((specialty) => (
            <li key={specialty}>{specialty}</li>
          ))}
          {hiddenCount > 0 && (
            <li>
              <button type="button" onClick={() => setAreAllShown(true)}>
                +{hiddenCount} more
              </button>
            </li>
          )}
        </ul>
        {copy.highlight && <p className="pr-highlight">{copy.highlight}</p>}
        <div className="pr-welcome-actions">
          <BookingDialog {...booking} trigger={<Button className="pr-btn">{copy.book}</Button>} />
          <Button asChild className="pr-btn pr-btn-light">
            <SiteLink href={copy.appUrl}>{copy.instant}</SiteLink>
          </Button>
          <small>{copy.ctaNote}</small>
        </div>
      </Welcome>

      <dl className="pr-wrap pr-facts">
        {copy.facts.map((fact) => (
          <div key={fact.label}>
            <dd>{fact.value}</dd>
            <dt>{fact.label}</dt>
          </div>
        ))}
        {copy.details.map((detail) => (
          <div key={detail.label} className="is-text">
            <dt>{detail.label}</dt>
            <dd>{detail.value}</dd>
          </div>
        ))}
      </dl>

      <section className="pr-section pr-wrap pr-split">
        <header>
          <h2>{copy.recommended.title}</h2>
          <BookingDialog {...booking} trigger={<Button className="pr-btn">{copy.recommended.cta}</Button>} />
        </header>
        <ul className="pr-recommended">
          {copy.recommended.items.map((item) => (
            <li key={item}>
              <Check size="1.25rem" strokeWidth={2.2} />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="pr-panel pr-credentials">
        <div>
          <img src={scene('medal')} alt="" loading="lazy" />
          <h3>{honours.title}</h3>
          {honours.items.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
        <div>
          <img src={scene('books')} alt="" loading="lazy" />
          <h3>
            {degree.titles.map((title) => (
              <span key={title}>{title}</span>
            ))}
          </h3>
          <p>{degree.text}</p>
          <p>{degree.specialties}</p>
        </div>
      </section>

      <section className="pr-section pr-wrap">
        <header className="pr-heading-row">
          <h2>{copy.paths.title}</h2>
          <p>{copy.paths.text}</p>
        </header>
        <ul className="pr-paths">
          <li>
            <BookingDialog
              {...booking}
              trigger={
                <button type="button">
                  <img src={scene('chat')} alt="" loading="lazy" />
                  <h3>{copy.paths.first}</h3>
                  <ArrowRight />
                </button>
              }
            />
          </li>
          <li>
            <BookingDialog
              {...booking}
              trigger={
                <button type="button">
                  <img src={scene('plant')} alt="" loading="lazy" />
                  <h3>{copy.paths.followUp}</h3>
                  <ArrowRight />
                </button>
              }
            />
          </li>
          <li>
            <button type="button" onClick={showHowTherapyWorks}>
              <img src={scene('tea')} alt="" loading="lazy" />
              <h3>{copy.paths.learn}</h3>
              <ArrowDown />
            </button>
          </li>
        </ul>
      </section>

      <Questions id="therapy-faq" copy={copy.faq} open={openQuestion} onOpenChange={setOpenQuestion} />

      <section className="pr-section pr-wrap pr-split">
        <header>
          <h2>{copy.benefits.title}</h2>
          <p>{copy.benefits.text}</p>
        </header>
        <ul className="pr-therapy-benefits">
          {copy.benefits.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <Farewell
        copy={copy}
        action={
          <BookingDialog
            {...booking}
            trigger={<Button className="pr-btn pr-btn-small">{copy.bar.cta}</Button>}
          />
        }
      />
    </>
  )
}
