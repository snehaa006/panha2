import { useBodyClass } from '@/hooks/useBodyClass'
import type { Profile } from '@/lib/types'
import '@/profile/booking.css'
import './professional.css'
import './profile.css'
import Header from './components/Header'
import BuddyProfile from './components/profile/BuddyProfile'
import TherapistProfile from './components/profile/TherapistProfile'

/** A buddy's or therapist's page in the professional design. Its words live in `src/profile/content.ts`. */
export default function ProfilePage({ profile }: { profile: Profile }) {
  useBodyClass('pr-body')
  const isTherapist = profile.role === 'therapist'
  return (
    <div className="pr pr-profile">
      <Header current={isTherapist ? 'Therapist' : 'Buddies'} />
      {isTherapist ? <TherapistProfile profile={profile} /> : <BuddyProfile profile={profile} />}
    </div>
  )
}
