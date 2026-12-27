import { useMemo, useState } from 'react'
import { getNextSlot } from '@/lib/schedule'
import type { TherapistProfile } from '@/lib/types'

export const concerns = [
  'All',
  'Relationship',
  'Career',
  'Sexual Wellness',
  'Self Improvement',
  'Academic',
  'Psychological Disorders',
  'LGBTQIA+',
]
export const languages = ['All', 'English', 'Hindi', 'Punjabi', 'Bengali', 'Telugu', 'Marathi']
export const sortOptions = [
  {
    label: 'Earliest Available',
    value: 'availability',
  },
  {
    label: 'Most Experienced',
    value: 'experience',
  },
]

/** Keywords that make a therapist relevant to each concern filter. */
const concernKeywords: Record<string, string[]> = {
  Relationship: ['relationship', 'family', 'marriage', 'couple'],
  Career: ['career', 'job', 'work', 'profession'],
  'Sexual Wellness': ['sex', 'intimacy', 'gender', 'identity', 'couple'],
  'Self Improvement': ['self', 'growth', 'confidence', 'esteem', 'habit', 'overthinking', 'mindfulness'],
  Academic: ['academic', 'student', 'study', 'exam', 'aspirant'],
  'Psychological Disorders': [
    'disorder',
    'clinical',
    'depression',
    'anxiety',
    'adhd',
    'cbt',
    'ocd',
    'trauma',
  ],
  'LGBTQIA+': ['lgbtq', 'queer', 'gay', 'trans', 'identity'],
}

function matchesConcern(therapist: TherapistProfile, concern: string): boolean {
  if (concern === 'All') return true
  const haystack = [
    therapist.full_name,
    therapist.short_bio,
    therapist.title,
    ...therapist.expertise,
    ...therapist.languages,
  ]
    .join(' ')
    .toLowerCase()
  return concernKeywords[concern].some((keyword) => haystack.includes(keyword))
}

function matchesQuery(therapist: TherapistProfile, query: string): boolean {
  const needle = query.toLowerCase()
  return [therapist.full_name, therapist.short_bio, therapist.title, ...therapist.expertise].some((text) =>
    text.toLowerCase().includes(needle),
  )
}

/** Some entries hold several languages, such as "English and Hindi", so this looks inside them. */
const speaks = (therapist: TherapistProfile, language: string) =>
  language === 'All' || therapist.languages.some((spoken) => spoken.includes(language))

export function useTherapistSearch(therapists: TherapistProfile[]) {
  const [query, setQuery] = useState('')
  const [concern, setConcern] = useState('All')
  const [language, setLanguage] = useState('All')
  const [sortBy, setSortBy] = useState('availability')

  const visible = useMemo(() => {
    const matches = therapists
      .filter(
        (therapist) =>
          matchesQuery(therapist, query) && matchesConcern(therapist, concern) && speaks(therapist, language),
      )
      .map((therapist) => ({ therapist, nextSlot: getNextSlot(therapist.id) }))
    if (sortBy === 'experience') {
      return matches.sort((a, b) => b.therapist.experience_years - a.therapist.experience_years)
    }
    return matches.sort((a, b) => (a.nextSlot?.timestamp ?? Infinity) - (b.nextSlot?.timestamp ?? Infinity))
  }, [therapists, query, concern, language, sortBy])

  const isFiltered = query !== '' || concern !== 'All' || language !== 'All'
  const reset = () => {
    setQuery('')
    setConcern('All')
    setLanguage('All')
    setSortBy('availability')
  }
  return {
    query,
    setQuery,
    concern,
    setConcern,
    language,
    setLanguage,
    sortBy,
    setSortBy,
    visible,
    isFiltered,
    reset,
  }
}
