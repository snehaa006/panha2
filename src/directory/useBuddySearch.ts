import { useMemo, useState } from 'react'
import type { BuddyProfile } from '@/lib/types'

/** Topics to filter by. A buddy matches when any keyword appears in their name, bio, tags or languages. */
export const topics = [
  {
    id: 'all',
    label: 'All Topics',
    keywords: [],
  },
  {
    id: 'anxiety',
    label: 'Anxiety & Overthinking',
    keywords: ['anxiety', 'overthinking', 'panic', 'stress', 'mind', 'worry', 'restless', 'fear', 'tension'],
  },
  {
    id: 'relationship',
    label: 'Relationship & Breakup',
    keywords: [
      'relationship',
      'toxic',
      'breakup',
      'dating',
      'marriage',
      'love',
      'heartbreak',
      'partner',
      'divorce',
    ],
  },
  {
    id: 'loneliness',
    label: 'Loneliness & Empty',
    keywords: ['loneliness', 'lonely', 'empty', 'alone', 'isolated', 'friends', 'friendship', 'sad'],
  },
  {
    id: 'academic',
    label: 'Academic & Exams',
    keywords: ['academic', 'student', 'exam', 'study', 'college', 'school', 'pressure', 'neet', 'jee'],
  },
  {
    id: 'career',
    label: 'Work & Career Stress',
    keywords: ['work', 'career', 'job', 'corporate', 'office', 'burnout', 'finance', 'boss', 'interview'],
  },
  {
    id: 'family',
    label: 'Family Dispute',
    keywords: ['family', 'parents', 'dispute', 'home', 'relative', 'relatives', 'mom', 'dad'],
  },
  {
    id: 'listener',
    label: 'Venting / Need to Talk',
    keywords: ['listener', 'support', 'vent', 'talk', 'chat', 'guidance', 'listen', 'hear', 'peace'],
  },
  {
    id: 'growth',
    label: 'Self-Growth & Confidence',
    keywords: ['growth', 'confidence', 'self', 'habit', 'motivation', 'esteem', 'improvement', 'healing'],
  },
]

const getSearchText = (buddy: BuddyProfile) =>
  [buddy.full_name, buddy.short_bio, buddy.about_experience ?? '', ...buddy.tags, ...buddy.languages]
    .join(' ')
    .toLowerCase()

export function useBuddySearch(buddies: BuddyProfile[]) {
  const [query, setQuery] = useState('')
  const [topicId, setTopicId] = useState('all')
  const topic = topics.find((option) => option.id === topicId) ?? topics[0]

  const visible = useMemo(() => {
    const needle = query.toLowerCase().trim()
    return buddies.filter((buddy) => {
      const text = getSearchText(buddy)
      const isOnTopic = topic.id === 'all' || topic.keywords.some((keyword) => text.includes(keyword))
      return isOnTopic && text.includes(needle)
    })
  }, [buddies, query, topic])

  const reset = () => {
    setQuery('')
    setTopicId('all')
  }
  return { query, setQuery, topic, setTopicId, visible, reset }
}
