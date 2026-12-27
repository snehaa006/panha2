import { Button } from '@/components/ui/button'
import { buddies } from '@/data/profiles'
import { buddiesPage as copy } from '@/directory/content'
import Choices from '@/directory/Choices'
import PeopleSwitch from '@/directory/PeopleSwitch'
import ProfilePhoto from '@/directory/ProfilePhoto'
import SearchField from '@/directory/SearchField'
import { topics, useBuddySearch } from '@/directory/useBuddySearch'
import { APP_DOWNLOAD_URL } from '@/lib/constants'
import { tidyBio } from '@/profile/content'
import SiteLink from '@/shared/SiteLink'
import './professional.css'
import './directory.css'
import { scene } from './assets'
import Guide from './components/directory/Guide'
import Shell from './components/Shell'

const topicOptions = topics.map((topic) => ({ value: topic.id, label: topic.label }))

/** An arcade by the sea with a chair in every arch, then every buddy in an arch of their own. */
export default function BuddiesPage() {
  const { query, setQuery, topic, setTopicId, visible, reset } = useBuddySearch(buddies)
  return (
    <Shell current="Buddies">
      <section className="pr-arcade">
        <img src={scene('arcade')} alt="" fetchPriority="high" />
        <div>
          <PeopleSwitch copy={copy.switch} to="/therapist" />
          <h1>{copy.title}</h1>
          <p>{copy.text}</p>
          <SearchField label={copy.search} value={query} onChange={setQuery} />
        </div>
      </section>

      <section className="pr-wrap">
        <div className="pr-filters">
          <p>
            <b className="pr-live">
              {visible.length} {copy.live}
            </b>
            <span aria-live="polite">
              {topic.id === 'all'
                ? copy.filterTitle
                : `${copy.filteredBy} ${topic.label} (${visible.length} found)`}
            </span>
          </p>
          <Choices label={copy.filterTitle} options={topicOptions} value={topic.id} onChange={setTopicId} />
        </div>
        {visible.length > 0 ? (
          <>
            <ul className="pr-people">
              {visible.map((buddy, index) => (
                <li key={buddy.id}>
                  <div className="pr-arch">
                    <ProfilePhoto
                      profile={buddy}
                      alt={`${buddy.full_name} – Panha Trained Peer Listener Buddy`}
                      loading={index < 4 ? 'eager' : 'lazy'}
                    />
                  </div>
                  <h2>{buddy.full_name}</h2>
                  <p className="pr-role">
                    {copy.card.role}{' '}
                    <span className={buddy.is_online ? 'pr-live' : ''}>
                      {buddy.is_online ? copy.card.live : copy.card.offline}
                    </span>
                  </p>
                  <p className="pr-short-bio">{tidyBio(buddy.short_bio)}</p>
                  <div className="pr-actions">
                    <Button asChild className="pr-btn pr-btn-small">
                      <SiteLink href={APP_DOWNLOAD_URL}>{copy.card.talk}</SiteLink>
                    </Button>
                    {/* Its hit area covers the photo as well. */}
                    <SiteLink
                      className="pr-link"
                      href={`https://www.panhacare.com/${buddy.slug}`}
                      aria-label={`View ${buddy.full_name}'s profile`}
                    >
                      {copy.card.profile}
                    </SiteLink>
                  </div>
                </li>
              ))}
            </ul>
            <p className="pr-total">{copy.total(visible.length)}</p>
          </>
        ) : (
          <div className="pr-nobody">
            <h2>{copy.empty.title}</h2>
            <p>{query ? copy.empty.noResult(query) : copy.empty.noMatch}</p>
            <Button className="pr-btn" onClick={reset}>
              {copy.empty.reset}
            </Button>
          </div>
        )}
      </section>

      <Guide copy={copy} sculptures={['voice', 'anon', 'buddy-pair']} />
    </Shell>
  )
}
