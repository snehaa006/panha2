import { APP_DOWNLOAD_URL, APP_STORE_URL, PLAY_STORE_URL } from '@/lib/constants'
import type { BuddyProfile, Profile, TherapistProfile } from '@/lib/types'

/** Every word on the profile pages. */

export interface Question {
  q: string
  a: string
}

const getFirstName = (profile: Profile) => profile.full_name.split(' ')[0] || profile.full_name

const fallbackPhoto = '/assets/person.png'

/** What a buddy's page and a therapist's page have in common. */
const getSharedCopy = (profile: Profile) => ({
  firstName: getFirstName(profile),
  photo: profile.avatar_url ?? fallbackPhoto,
  thumbnailAlt: `${profile.full_name} on Panha`,
  appUrl: APP_DOWNLOAD_URL,
  app: {
    title: `Connect with ${getFirstName(profile)} on Panha`,
    text: '100% private audio & chat. No phone number shared.',
    closing: 'One call away. Talk to a caring buddy anytime.',
    stores: [
      { small: 'Download on', label: 'App Store', href: APP_STORE_URL },
      { small: 'GET IT ON', label: 'Google Play', href: PLAY_STORE_URL },
    ],
  },
})

export const share = { label: 'Share', title: 'Share profile', done: 'Link Copied!' }

export const endNotes = {
  promise: '100% Confidential',
  brand: 'Panha',
  links: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms', href: '/terms-and-conditions' },
  ],
  crisis: 'Not for immediate suicide crisis. If in severe distress, please call Tele-MANAS (14416) or 112.',
}

// ---------- Buddies ----------

const defaultTopics = [
  'Overthinking',
  'Relationships',
  'Work & Exams',
  'Loneliness',
  'Family Pressure',
  'Venting & Crying',
]

/** Bios are typed by the buddies themselves; this evens out stray quotes, commas and spaces. */
export const tidyBio = (bio: string) =>
  bio
    .replace(/["'“”‘’«»„]/g, '')
    .replace(/\s*;\s*/g, ', ')
    .replace(/,\s*,+/g, ', ')
    .replace(/,\s*\./g, '.')
    .replace(/::+/g, ':')
    .replace(/\.([a-zA-Z])/g, '. $1')
    .replace(/\s+/g, ' ')
    .trim()

export function getBuddyCopy(profile: BuddyProfile) {
  const shared = getSharedCopy(profile)
  const { firstName } = shared
  return {
    ...shared,
    photoAlt: `${profile.full_name} – Panha Trained Peer Listener Buddy`,
    status: 'Available Now',
    statusNote: 'Connects in a minute',
    title: `Hi! I am ${profile.full_name}`,
    role: 'Peer Listener on Panha',
    verified: 'Verified Panha Buddy',
    bio: tidyBio(profile.short_bio),
    languages: profile.languages.join(', ') || 'Hindi, English',
    offer: 'First 10 Mins Free',
    privacy: '100% Anonymous',
    cta: `Connect with ${firstName} · Free 10 Mins →`,
    ctaNote: 'Private audio & chat on Panha',
    topics: {
      title: 'What people talk about',
      text: 'No topic is too small. You set the pace:',
      items: profile.expertise.length > 0 ? profile.expertise : defaultTopics,
    },
    connect: {
      title: `Ways to Connect with ${firstName}`,
      text: 'Instant connection on Panha app • 100% Anonymous',
      recommended: 'Recommended',
      items: [
        { title: '1-on-1 Voice Call', text: 'Audio only • 100% Private', cta: 'Call Now →' },
        { title: 'Anonymous Chat', text: 'Real-time text • Safe & quiet', cta: 'Start Chat →' },
        { title: 'Private Video Session', text: 'Face-to-face • Strictly optional', cta: 'Book Session →' },
      ],
    },
    pledge: {
      title: 'Our Safe Space Pledge',
      items: ['100% Anonymous', 'Zero Judgment', 'Your Pace'],
    },
    faq: {
      title: 'Before you reach out',
      text: `Common questions about starting your first session with ${firstName}.`,
      items: [
        {
          q: 'How does connecting with a buddy work?',
          a: `You can start a private Voice Call or Chat directly with ${firstName} on the Panha app in under a minute. Every session is completely anonymous, and new users can try their first 10 minutes with a Buddy free without adding a card.`,
        },
        {
          q: "What if I feel awkward or don't know what to say?",
          a: `Feeling unsure about how to start is completely normal, and many people begin with a simple "I don't know where to begin." ${firstName} is trained in active, empathetic listening to create a calm, non-judgmental space at your own pace.`,
        },
        {
          q: 'Will my identity or phone number ever be revealed?',
          a: "Never. All audio calls and chats run directly inside Panha's encrypted platform, so your phone number, real name, and personal details stay strictly private.",
        },
        {
          q: 'Do I need to turn on my video camera?',
          a: 'No camera is required for peer support sessions. Voice calls and text chats are completely audio-only or text-based, and video sessions are strictly optional inside the app.',
        },
      ] satisfies Question[],
    },
    bar: { title: `Talk to ${firstName}`, text: '100% Anonymous · Safe', cta: 'Connect Free →' },
  }
}

export type BuddyCopy = ReturnType<typeof getBuddyCopy>

// ---------- Therapists ----------

/** Some counts already carry the word, such as "1500+ Sessions". */
export const getSessionCount = (therapist: TherapistProfile, word: string) =>
  therapist.sessionsCount.includes(word) ? therapist.sessionsCount : `${therapist.sessionsCount} ${word}`

/** Maps words found in a therapist's specialties to the concerns shown under "Recommended For". */
const concernRules: { label: string; keywords: string[] }[] = [
  { label: 'Anxiety', keywords: ['anxi', 'panic', 'phobia', 'worry'] },
  { label: 'Depression', keywords: ['depress', 'low mood', 'dysthymia', 'bipolar'] },
  { label: 'Mood', keywords: ['depress', 'low mood', 'dysthymia', 'bipolar'] },
  { label: 'Relationship Concerns', keywords: ['relation', 'couple', 'marriage', 'marital', 'infidelity'] },
  { label: 'Anger/ stress', keywords: ['stress', 'anger', 'burnout'] },
  { label: 'Work life balance', keywords: ['work', 'career', 'corporate', 'balance'] },
  { label: 'Grief', keywords: ['grief', 'loss', 'bereavement'] },
  { label: 'Trauma/Abuse', keywords: ['trauma', 'ptsd', 'abuse', 'inner child'] },
  { label: 'Family Issues', keywords: ['family', 'parenting'] },
  { label: 'Self esteem', keywords: ['self', 'esteem', 'confidence'] },
  { label: 'Adolescent Care', keywords: ['child', 'adolescent', 'teen', 'youth'] },
  { label: 'self awareness', keywords: ['awareness', 'mindfulness', 'cbt'] },
  { label: 'OCD & Overthinking', keywords: ['ocd', 'compulsive'] },
  { label: 'Sleep Concerns', keywords: ['sleep', 'insomnia'] },
]

const defaultConcerns = [
  'Anxiety',
  'Anger/ stress',
  'Family Issues',
  'Depression',
  'Self esteem',
  'Mood',
  'Grief',
  'Work life balance',
  'self awareness',
  'Relationship Concerns',
  'Trauma/Abuse',
]

function getRecommendedFor(profile: TherapistProfile): string[] {
  const topics = [...profile.expertise, ...profile.specialties, ...profile.tags].map((topic) =>
    topic.toLowerCase(),
  )
  const matched = topics.flatMap((topic) =>
    concernRules
      .filter((rule) => rule.keywords.some((word) => topic.includes(word)))
      .map((rule) => rule.label),
  )
  return [...new Set([...matched, ...defaultConcerns])].slice(0, 11)
}

const isSameText = (a: string, b?: string | null) => a.toLowerCase() === b?.toLowerCase()

export function getTherapistCopy(profile: TherapistProfile) {
  const shared = getSharedCopy(profile)
  const { firstName } = shared
  const highlights = profile.highlights ?? []
  const title = profile.title || 'Counselling Psychologist'
  return {
    ...shared,
    photoAlt: `${profile.full_name} – ${title} on Panha`,
    status: 'Available for Appointments',
    statusNote: 'Verified Clinically',
    title: profile.full_name,
    role: title,
    verified: 'Verified Clinically',
    bio: profile.short_bio.replace(/^["'“”\s]+|["'“”\s]+$/g, '').replace(/["“”]/g, ''),
    specialties: profile.specialties,
    highlight: highlights.length > 0 ? highlights.join(' • ') : profile.badge,
    book: 'Book Now',
    instant: 'Instant Connect',
    ctaNote: 'Verified Clinically · 100% Confidential · Direct Booking',
    facts: [
      { label: profile.experienceLabel, value: `${profile.experience_years}+ Yrs` },
      { label: profile.sessionsLabel, value: profile.sessionsCount },
    ],
    details: [
      { label: 'Languages:', value: profile.languages.join(', ') || 'English, Hindi' },
      { label: 'Degree:', value: profile.qualifications.join(', ') },
    ].filter((detail) => detail.value),
    recommended: {
      title: 'Recommended For',
      items: getRecommendedFor(profile),
      cta: `Consult with ${profile.full_name} · Clinically Reviewed`,
    },
    credentials: {
      honours: {
        title: profile.badge || highlights[0] || 'Gold Medalist',
        items:
          highlights.length > 0
            ? highlights.filter((item, index) =>
                profile.badge ? !isSameText(item, profile.badge) : index > 0,
              )
            : [
                'Featured in The Hindu & The Times of India',
                'Panelist under Manodarpan (Ministry of Education)',
                'Worked with EY, BHEL, SBI, Indian Army & Delhi Police',
              ],
      },
      degree: {
        titles: profile.qualifications.length > 0 ? profile.qualifications : [title],
        text: `${title} · Certified & Registered`,
        specialties: profile.specialties.slice(0, 6).join(' • '),
      },
    },
    paths: {
      title: 'What brings you here today?',
      text: 'Choose your path',
      first: 'Book Your First Session',
      // The word joiners (U+2060) keep "Follow-up" on one line.
      followUp: 'Book Your Follow\u2060-\u2060up Session',
      learn: 'Learn How Therapy Works?',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'What happens during the first therapy session?',
          a: `Your first session is a gentle, structured assessment where ${firstName} listens to your concerns, understands your history, and collaboratively outlines your therapeutic goals without any rush or judgment.`,
        },
        {
          q: 'How does online appointment booking work?',
          a: 'Select your preferred date, time, and session format (Call, Chat, or Video) and proceed to secure checkout. You will receive immediate appointment confirmation and private session room details.',
        },
        {
          q: 'Can I reschedule or cancel my appointment?',
          a: 'Yes. You can reschedule or cancel your session up to 4 hours before the scheduled time with zero hassle from your dashboard or confirmation link.',
        },
        {
          q: 'Is what I share completely confidential?',
          a: 'Absolutely. All consultations strictly follow clinical medical ethics and mental health privacy standards. Your personal conversations are 100% confidential.',
        },
      ] satisfies Question[],
    },
    benefits: {
      title: 'Benefit of Therapy Sessions',
      text: 'Licensed · Expert · Confidential',
      items: ['Licensed Experts', '100% Confidential', 'Evidence-Based', 'At Your Pace'],
    },
    bar: { title: profile.full_name, text: title, cta: 'Book Now' },
  }
}

export type TherapistCopy = ReturnType<typeof getTherapistCopy>
