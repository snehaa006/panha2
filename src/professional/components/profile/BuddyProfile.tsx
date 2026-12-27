import { Languages, Lock, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { BuddyProfile as Buddy } from '@/lib/types'
import { getBuddyCopy } from '@/profile/content'
import SiteLink from '@/shared/SiteLink'
import { scene } from '../../assets'
import Farewell from './Farewell'
import Questions from './Questions'
import Welcome from './Welcome'

/** Sculpture and card tint of each way to connect; the tints are the ones of the services on the home page. */
const ways = [
  { sculpture: 'voice', tint: 'is-buddy' },
  { sculpture: 'chat', tint: 'is-session' },
  { sculpture: 'video', tint: 'is-anon' },
]
const pledgeSculptures = ['anon', 'door', 'plant']

export default function BuddyProfile({ profile }: { profile: Buddy }) {
  const copy = getBuddyCopy(profile)
  return (
    <>
      <Welcome copy={copy}>
        <ul className="pr-welcome-facts">
          <li>
            <Languages size="1.1875rem" />
            {copy.languages}
          </li>
          <li>
            <Sparkles size="1.1875rem" />
            {copy.offer}
          </li>
          <li>
            <Lock size="1.1875rem" />
            {copy.privacy}
          </li>
        </ul>
        <div className="pr-welcome-actions">
          <Button asChild className="pr-btn">
            <SiteLink href={copy.appUrl}>{copy.cta}</SiteLink>
          </Button>
          <small>{copy.ctaNote}</small>
        </div>
      </Welcome>

      <section className="pr-section pr-wrap pr-split">
        <header>
          <h2>{copy.topics.title}</h2>
          <p>{copy.topics.text}</p>
        </header>
        <ul className="pr-topic-words">
          {copy.topics.items.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </section>

      <section className="pr-section pr-wrap">
        <header className="pr-heading-row">
          <h2>{copy.connect.title}</h2>
          <p>{copy.connect.text}</p>
        </header>
        <ul className="pr-services pr-ways-to-connect">
          {copy.connect.items.map((way, index) => (
            <li key={way.title} className={`pr-service ${ways[index].tint}`}>
              {index === 0 && <span className="pr-tag">{copy.connect.recommended}</span>}
              <div className="pr-sculpture">
                <img src={scene(ways[index].sculpture)} alt="" loading="lazy" />
              </div>
              <h3>{way.title}</h3>
              <p>{way.text}</p>
              <div className="pr-service-foot">
                <Button asChild className={`pr-btn ${index === 0 ? 'pr-btn-light' : ''}`}>
                  <SiteLink href={copy.appUrl}>{way.cta}</SiteLink>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="pr-panel pr-pledge">
        <h2>{copy.pledge.title}</h2>
        <ul>
          {copy.pledge.items.map((promise, index) => (
            <li key={promise}>
              <SiteLink href={copy.appUrl}>
                <img src={scene(pledgeSculptures[index])} alt="" loading="lazy" />
                <h3>{promise}</h3>
              </SiteLink>
            </li>
          ))}
        </ul>
      </section>

      <Questions copy={copy.faq} />
      <Farewell
        copy={copy}
        action={
          <Button asChild className="pr-btn pr-btn-small">
            <SiteLink href={copy.appUrl}>{copy.bar.cta}</SiteLink>
          </Button>
        }
      />
    </>
  )
}
