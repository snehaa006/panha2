import type { Profile } from '@/lib/types'
import './professional.css'
import './profile.css'
import '@/profile/booking.css'
import BuddyProfile from './components/profile/BuddyProfile'
import TherapistProfile from './components/profile/TherapistProfile'
import Shell from './components/Shell'

/** A buddy's or therapist's page in this design. Its words live in `src/profile/content.ts`. */
export default function ProfilePage({ profile }: { profile: Profile }) {
  const isTherapist = profile.role === 'therapist'
  return (
    <Shell className="pr-profile" current={isTherapist ? 'Therapist' : 'Buddies'} hasFooter={false}>
      {isTherapist ? <TherapistProfile profile={profile} /> : <BuddyProfile profile={profile} />}
    </Shell>
  )
}
