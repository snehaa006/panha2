import { BadgeCheck, CalendarDays, Languages, ShieldCheck } from 'lucide-react'
import { BookingDialog } from '@/components/booking/BookingDialog'
import { Button } from '@/components/ui/button'
import { therapists } from '@/data/profiles'
import { therapistsPage as copy } from '@/directory/content'
import Choices from '@/directory/Choices'
import PeopleSwitch from '@/directory/PeopleSwitch'
import ProfilePhoto from '@/directory/ProfilePhoto'
import SearchField from '@/directory/SearchField'
import SelectField from '@/directory/SelectField'
import { concerns, languages, sortOptions, useTherapistSearch } from '@/directory/useTherapistSearch'
import type { NextSlot } from '@/lib/schedule'
import type { TherapistProfile } from '@/lib/types'
import '@/profile/booking.css'
import { getSessionCount } from '@/profile/content'
import SiteLink from '@/shared/SiteLink'
import './professional.css'
import './directory.css'
import { scene } from './assets'
import Guide from './components/directory/Guide'
import Shell from './components/Shell'

const { card } = copy
const VISIBLE_SPECIALTIES = 3
const concernOptions = concerns.map((concern) => ({ value: concern, label: concern }))
const languageOptions = languages.map((language) => ({
  value: language,
  label: language === 'All' ? copy.allLanguages : language,
}))

function Entry({ therapist, nextSlot }: { therapist: TherapistProfile; nextSlot: NextSlot | null }) {
  const { specialties } = therapist
  return (
    <li>
      <div className="pr-arch">
        <ProfilePhoto
          profile={therapist}
          alt={`${therapist.full_name} – ${therapist.title} on Panha`}
          loading="lazy"
        />
      </div>
      <div className="pr-entry-name">
        <h3>
          {therapist.full_name}
          <BadgeCheck size="1.375rem" strokeWidth={1.9} aria-label="Verified Psychologist" />
        </h3>
        <p>{therapist.title}</p>
        <p className="pr-entry-years">
          <b>{therapist.experienceYears}</b>
          <b>{getSessionCount(therapist, card.sessions)}</b>
        </p>
      </div>
      <div className="pr-entry-about">
        <p className="pr-short-bio">{therapist.short_bio}</p>
        <ul className="pr-specialties">
          {specialties.slice(0, VISIBLE_SPECIALTIES).map((specialty) => (
            <li key={specialty}>{specialty}</li>
          ))}
          {specialties.length > VISIBLE_SPECIALTIES && <li>+{specialties.length - VISIBLE_SPECIALTIES}</li>}
        </ul>
      </div>
      <div className="pr-entry-book">
        <p>
          <CalendarDays size="1.125rem" />
          <b>{nextSlot?.label ?? card.noSlot}</b>
        </p>
        <p>
          <Languages size="1.125rem" />
          {therapist.languages.join(' • ')}
        </p>
        <p>
          <ShieldCheck size="1.125rem" />
          {card.privacy}
        </p>
        <div className="pr-actions">
          <BookingDialog
            therapist={therapist}
            className="pr bk"
            trigger={<Button className="pr-btn pr-btn-small">{card.book}</Button>}
          />
          <SiteLink className="pr-link" href={`https://www.panhacare.com/${therapist.slug}`}>
            {card.profile}
          </SiteLink>
        </div>
      </div>
    </li>
  )
}

/** The round window at the top, and below it a register with one line per therapist. */
export default function TherapistsPage() {
  const search = useTherapistSearch(therapists)
  return (
    <Shell current="Therapist">
      <section className="pr-panel pr-consulting">
        <img src={scene('moon-side')} alt="" fetchPriority="high" />
        <div>
          <PeopleSwitch copy={copy.switch} to="/buddies" />
          <h1>{copy.title}</h1>
          <p>{copy.text}</p>
          <SearchField label={copy.search} value={search.query} onChange={search.setQuery} />
        </div>
      </section>

      <section className="pr-wrap">
        <div className="pr-filters pr-therapist-filters">
          <Choices
            label={copy.topic}
            options={concernOptions}
            value={search.concern}
            onChange={search.setConcern}
          />
          <div>
            <SelectField
              label={copy.language}
              options={languageOptions}
              value={search.language}
              onChange={search.setLanguage}
            />
            <SelectField
              label={copy.sort}
              options={sortOptions}
              value={search.sortBy}
              onChange={search.setSortBy}
            />
            {search.isFiltered && (
              <button type="button" className="pr-link" onClick={search.reset}>
                {copy.clear}
              </button>
            )}
          </div>
        </div>
        {search.visible.length > 0 ? (
          <>
            <div className="pr-instant">
              <img src={scene('buddy-pair')} alt="" />
              <div>
                <h2>{copy.instant.title}</h2>
                <p>{copy.instant.text}</p>
              </div>
              <Button asChild className="pr-btn pr-btn-light">
                <SiteLink href={`https://www.panhacare.com${copy.instant.href}`}>
                  <span className="pr-uncapped">{copy.instant.cta}</span>
                </SiteLink>
              </Button>
            </div>
            <h2 className="pr-available">{copy.available(search.visible.length)}</h2>
            <ul className="pr-therapists">
              {search.visible.map(({ therapist, nextSlot }) => (
                <Entry key={therapist.id} therapist={therapist} nextSlot={nextSlot} />
              ))}
            </ul>
          </>
        ) : (
          <div className="pr-nobody">
            <h2>{copy.empty.title}</h2>
            <p>{copy.empty.text}</p>
            <Button className="pr-btn" onClick={search.reset}>
              {copy.empty.reset}
            </Button>
          </div>
        )}
      </section>

      <Guide copy={copy} sculptures={['chat', 'voice', 'video']} />
    </Shell>
  )
}
