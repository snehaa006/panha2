import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Brain,
  Briefcase,
  Check,
  ChevronDown,
  Flame,
  GraduationCap,
  Heart,
  Rainbow,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'
import TherapistCard from '@/components/therapists/TherapistCard'
import { getNextSlot } from '@/lib/schedule'
import type { TherapistProfile } from '@/lib/types'

const concernFilters = [
  'All',
  'Relationship',
  'Career',
  'Sexual Wellness',
  'Self Improvement',
  'Academic',
  'Psychological Disorders',
  'LGBTQIA+',
]
const languageFilters = ['All', 'English', 'Hindi', 'Punjabi', 'Bengali', 'Telugu', 'Marathi']
const sortOptions = [
  {
    label: 'Earliest Available',
    value: 'availability',
  },
  {
    label: 'Most Experienced',
    value: 'experience',
  },
]
const getConcernIcon = (concern: string) => {
  switch (concern) {
    case 'Relationship':
      return <Heart className="w-4 h-4" />
    case 'Career':
      return <Briefcase className="w-4 h-4" />
    case 'Sexual Wellness':
      return <Flame className="w-4 h-4" />
    case 'Self Improvement':
      return <TrendingUp className="w-4 h-4" />
    case 'Academic':
      return <GraduationCap className="w-4 h-4" />
    case 'Psychological Disorders':
      return <Brain className="w-4 h-4" />
    case 'LGBTQIA+':
      return <Rainbow className="w-4 h-4" />
    default:
      return <Sparkles className="w-4 h-4" />
  }
}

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

type Menu = 'language' | 'sort' | 'category'

interface TherapistExplorerProps {
  therapists: TherapistProfile[]
}

export default function TherapistExplorer({ therapists }: TherapistExplorerProps) {
  const [query, setQuery] = useState('')
  const [concernFilter, setConcernFilter] = useState('All')
  const [language, setLanguage] = useState('All')
  const [sortBy, setSortBy] = useState('availability')
  const [openMenu, setOpenMenu] = useState<Menu | null>(null)

  const visibleTherapists = useMemo(() => {
    const matches = therapists
      .filter(
        (therapist) =>
          matchesQuery(therapist, query) &&
          matchesConcern(therapist, concernFilter) &&
          (language === 'All' ||
            therapist.languages.some((spoken) => spoken.toLowerCase() === language.toLowerCase())),
      )
      .map((therapist) => ({ therapist, nextSlot: getNextSlot(therapist.id) }))
    if (sortBy === 'experience') {
      return matches.sort((a, b) => b.therapist.experience_years - a.therapist.experience_years)
    }
    return matches.sort((a, b) => (a.nextSlot?.timestamp ?? Infinity) - (b.nextSlot?.timestamp ?? Infinity))
  }, [therapists, query, concernFilter, language, sortBy])

  const hasActiveFilters = query !== '' || concernFilter !== 'All' || language !== 'All'
  const resetFilters = () => {
    setQuery('')
    setConcernFilter('All')
    setLanguage('All')
    setSortBy('availability')
  }
  const toggleMenu = (menu: Menu) => {
    setOpenMenu(openMenu === menu ? null : menu)
  }
  return (
    <div className="w-full bg-slate-50/50 min-h-screen pb-20 pt-2.5 sm:pt-0">
      <div className="max-w-6xl mx-auto px-4 sm:hidden">
        <div className="mb-4 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 relative mt-2 sm:mt-0">
          <div className="w-full sm:w-auto">
            <div className="flex sm:hidden p-1 bg-white border border-slate-200/60 rounded-full shadow-[0_2px_8px_-4px_rgba(0,0,0,0.05)] w-full mx-auto">
              <Link
                to="/buddies"
                className="flex-1 flex items-center justify-center gap-1.5 px-2 py-2 text-slate-500 hover:text-slate-800 rounded-full font-bold text-[13px] transition-all"
              >
                <Users size={16} />
                <span>Buddies</span>
              </Link>
              <div className="flex-1 flex items-center justify-center gap-1.5 px-2 py-2 bg-slate-900 text-white rounded-full shadow-md font-bold text-[13px] cursor-default">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z" />
                </svg>
                <span>Therapists</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative w-full bg-[#0073B1] bg-gradient-to-br from-[#0073B1] via-[#0b8bcf] to-[#0877b3] pt-5 pb-5 md:pt-6 md:pb-6 px-4 sm:px-6 lg:px-8 text-white shadow-sm mb-5 md:mb-6 md:rounded-b-[2rem] z-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none md:rounded-b-[2rem]">
          <div className="absolute top-0 right-0 w-[220px] h-[220px] md:w-[320px] md:h-[320px] bg-white/10 rounded-full blur-3xl -translate-y-12 translate-x-12" />
          <div className="absolute bottom-0 left-0 w-[150px] h-[150px] bg-[#F6CE38]/20 rounded-full blur-2xl translate-y-10 -translate-x-10" />
        </div>
        <div className="max-w-[1340px] mx-auto w-full relative z-10 flex flex-col gap-3 sm:gap-3.5">
          <div className="w-full flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-1">
            <div>
              <h1 className="text-xl sm:text-2xl md:text-[30px] font-black tracking-tight leading-tight">
                {'Talk to Verified '}
                <span className="text-[#F6CE38] underline decoration-white/40 decoration-2 md:decoration-4 underline-offset-4 md:underline-offset-6">
                  Psychologists
                </span>
                {' & Therapists Online'}
              </h1>
              <p className="text-xs sm:text-sm text-blue-100/95 font-medium mt-1.5 leading-relaxed max-w-2xl">
                Book confidential 1-on-1 chat, audio, or video counselling in India for anxiety,
                relationships, stress, and personal growth.
              </p>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-3 w-full">
            <div className="w-[300px] xl:w-[340px] shrink-0">
              <div className="relative flex items-center shadow-md shadow-blue-950/20 rounded-full bg-white">
                <Search className="absolute left-3.5 text-slate-400 w-4 h-4 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search therapists, concerns, skills..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white text-slate-800 text-xs sm:text-sm font-semibold outline-none focus:ring-2 focus:ring-[#F6CE38] placeholder-slate-400 transition-all shadow-inner"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="absolute right-2.5 text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
                    title="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
            <div className="flex-1 min-w-0 flex items-center justify-between gap-2.5 bg-white/10 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/20 shadow-inner">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none snap-x flex-1 min-w-0 py-0.5">
                {concernFilters.map((item) => {
                  const isSelected = concernFilter === item
                  return (
                    <button
                      key={item}
                      onClick={() => setConcernFilter(item)}
                      className={`snap-start shrink-0 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${isSelected ? 'bg-white text-[#0073B1] shadow-md font-extrabold scale-[1.02]' : 'bg-white/15 text-white/95 hover:bg-white/25 hover:text-white border border-white/15 backdrop-blur-xs font-semibold'}`}
                    >
                      {getConcernIcon(item)}
                      <span>{item}</span>
                    </button>
                  )
                })}
              </div>
              <div className="flex items-center gap-1.5 shrink-0 pl-1 border-l border-white/20">
                <div className="relative shrink-0">
                  <button
                    onClick={() => toggleMenu('language')}
                    className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border text-[11px] sm:text-xs font-bold flex items-center gap-1 transition-all cursor-pointer backdrop-blur-xs ${language !== 'All' ? 'border-[#F6CE38] bg-[#F6CE38] text-slate-900 shadow-sm' : 'border-white/25 hover:border-white/40 text-white bg-white/15 hover:bg-white/25'}`}
                  >
                    <span>
                      {'Lang: '}
                      <span className="font-extrabold">{language === 'All' ? 'Any' : language}</span>
                    </span>
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${openMenu === 'language' ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openMenu === 'language' && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                      <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-150 rounded-2xl shadow-2xl py-2 z-50 max-h-56 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-150 text-slate-800">
                        {languageFilters.map((item) => (
                          <button
                            key={item}
                            onClick={() => {
                              setLanguage(item)
                              setOpenMenu(null)
                            }}
                            className="w-full text-left px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-between cursor-pointer"
                          >
                            <span>{item === 'All' ? 'All Languages' : item}</span>
                            {language === item && <Check className="w-3.5 h-3.5 text-[#0073B1]" />}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
                <div className="relative shrink-0">
                  <button
                    onClick={() => toggleMenu('sort')}
                    className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border border-white/25 hover:border-white/40 text-[11px] sm:text-xs font-bold text-white bg-white/15 hover:bg-white/25 backdrop-blur-xs flex items-center gap-1 cursor-pointer transition-all"
                  >
                    <span>
                      {'Sort: '}
                      <span className="font-extrabold">
                        {sortOptions.find((item) => item.value === sortBy)?.label.split(' ')[0]}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${openMenu === 'sort' ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openMenu === 'sort' && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                      <div className="absolute right-0 mt-2 w-44 md:w-48 bg-white border border-slate-150 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-slate-800">
                        {sortOptions.map((item) => (
                          <button
                            key={item.value}
                            onClick={() => {
                              setSortBy(item.value)
                              setOpenMenu(null)
                            }}
                            className="w-full text-left px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-between cursor-pointer"
                          >
                            <span>{item.label}</span>
                            {sortBy === item.value && <Check className="w-3.5 h-3.5 text-[#0073B1]" />}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="p-1 sm:p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all shrink-0 flex items-center justify-center cursor-pointer"
                    title="Reset Filters"
                  >
                    <RotateCcw className="w-3 h-3 animate-spin-reverse" />
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="lg:hidden flex flex-col gap-2 w-full">
            <div className="flex items-center gap-1.5 w-full">
              <div className="flex-1 min-w-0 relative flex items-center shadow-sm rounded-full bg-white">
                <Search className="absolute left-3 text-slate-400 w-3.5 h-3.5 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full pl-8 pr-7 py-2 rounded-full bg-white text-slate-800 text-xs font-semibold outline-none focus:ring-2 focus:ring-[#F6CE38] placeholder-slate-400"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="absolute right-2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full cursor-pointer"
                    title="Clear search"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className="relative shrink-0">
                <button
                  onClick={() => toggleMenu('category')}
                  className={`px-2.5 py-2 rounded-full border text-xs font-bold flex items-center gap-1 transition-all cursor-pointer backdrop-blur-xs ${concernFilter !== 'All' ? 'border-[#F6CE38] bg-[#F6CE38] text-slate-900 shadow-sm' : openMenu === 'category' ? 'border-white bg-white/30 text-white' : 'border-white/25 hover:border-white/40 text-white bg-white/15'}`}
                >
                  <SlidersHorizontal className="w-3 h-3 shrink-0" />
                  <span className="truncate max-w-[76px] sm:max-w-none">
                    {concernFilter === 'All' ? 'Filtration' : concernFilter}
                  </span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${openMenu === 'category' ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>
              <div className="relative shrink-0">
                <button
                  onClick={() => toggleMenu('sort')}
                  className="px-2.5 py-2 rounded-full border border-white/25 hover:border-white/40 text-xs font-bold text-white bg-white/15 backdrop-blur-xs flex items-center gap-1 cursor-pointer transition-all"
                >
                  <span>
                    {sortOptions.find((item) => item.value === sortBy)?.label.split(' ')[0] || 'Sort'}
                  </span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${openMenu === 'sort' ? 'rotate-180' : ''}`}
                  />
                </button>
                {openMenu === 'sort' && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                    <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-150 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-slate-800">
                      <div className="px-3.5 py-1 text-[10px] uppercase tracking-wider font-extrabold text-slate-400 border-b border-slate-100 mb-1">
                        Sort By
                      </div>
                      {sortOptions.map((item) => (
                        <button
                          key={item.value}
                          onClick={() => {
                            setSortBy(item.value)
                            setOpenMenu(null)
                          }}
                          className="w-full text-left px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center justify-between cursor-pointer"
                        >
                          <span>{item.label}</span>
                          {sortBy === item.value && <Check className="w-3.5 h-3.5 text-[#0073B1]" />}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all shrink-0 flex items-center justify-center cursor-pointer"
                  title="Reset Filters"
                >
                  <RotateCcw className="w-3 h-3 animate-spin-reverse" />
                </button>
              )}
            </div>
            {openMenu === 'category' && (
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none snap-x py-1 pt-1 animate-in fade-in slide-in-from-top-1 duration-150">
                {concernFilters.map((item) => {
                  const isSelected = concernFilter === item
                  return (
                    <button
                      key={item}
                      onClick={() => {
                        setConcernFilter(item)
                        setOpenMenu(null)
                      }}
                      className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer shadow-xs ${isSelected ? 'bg-[#F6CE38] text-slate-900 font-black' : 'bg-white/20 hover:bg-white/30 text-white border border-white/20 backdrop-blur-xs font-semibold'}`}
                    >
                      {getConcernIcon(item)}
                      <span>{item}</span>
                    </button>
                  )
                })}
              </div>
            )}
            {concernFilter !== 'All' && openMenu !== 'category' && (
              <div className="flex items-center gap-1.5 text-xs text-white/90 pt-0.5">
                <span className="text-[11px] font-semibold text-white/70">Topic:</span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#F6CE38] text-slate-900 rounded-full font-extrabold text-[11px] shadow-xs">
                  <span>{concernFilter}</span>
                  <button
                    onClick={() => setConcernFilter('All')}
                    className="hover:text-red-700 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              </div>
            )}
          </div>
          {hasActiveFilters && (
            <div className="relative z-10 flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 text-xs text-white">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-white/70 mr-1">
                Active:
              </span>
              {concernFilter !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/20 backdrop-blur-xs rounded-lg text-xs font-bold text-white">
                  <span>
                    {'Topic: '}
                    {concernFilter}
                  </span>
                  <button
                    onClick={() => setConcernFilter('All')}
                    className="text-white/70 hover:text-white cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {query && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/20 backdrop-blur-xs rounded-lg text-xs font-bold text-white">
                  <span>Search: "{query}"</span>
                  <button
                    onClick={() => setQuery('')}
                    className="text-white/70 hover:text-white cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {language !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/20 backdrop-blur-xs rounded-lg text-xs font-bold text-white">
                  <span>
                    {'Language: '}
                    {language}
                  </span>
                  <button
                    onClick={() => setLanguage('All')}
                    className="text-white/70 hover:text-white cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-xs font-bold text-[#F6CE38] hover:text-white ml-auto hover:underline cursor-pointer"
              >
                Clear All
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="max-w-[1340px] mx-auto px-4 md:px-6 lg:px-8 pb-12">
        <div className="relative scroll-mt-6">
          <div className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-widest flex items-center justify-between">
            <span>Available Therapists ({visibleTherapists.length})</span>
          </div>
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5 md:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {visibleTherapists.length > 0 && (
                <motion.div
                  key={'instant-connect-card'}
                  layout
                  initial={false}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  transition={{
                    type: 'spring',
                    duration: 0.4,
                  }}
                  className="flex flex-col h-full"
                >
                  <div className="group flex flex-col bg-white rounded-[1.5rem] md:rounded-[2rem] border border-slate-200/70 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.06)] hover:shadow-xl hover:border-blue-200/60 transition-all duration-300 hover:-translate-y-1 flex-1 relative overflow-hidden justify-between">
                    <div className="p-5 md:p-6 flex gap-4 sm:gap-5 items-center flex-1">
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-blue-50/50 border border-blue-100 shrink-0 flex items-center justify-center p-3 sm:p-3.5 transition-all duration-500 group-hover:scale-105 group-hover:shadow-md group-hover:shadow-[#0073B1]/10">
                        <img
                          src="/logo-light.svg"
                          alt="Panha Logo"
                          width={80}
                          height={80}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base sm:text-lg md:text-xl font-extrabold text-slate-900 group-hover:text-[#0073B1] transition-colors leading-tight">
                          Talk to a Buddy instantly
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1.5 leading-relaxed">
                          We'll connect you to the best peer available now
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/buddies"
                      className="w-full text-center py-3.5 bg-[#0073B1] text-white hover:bg-[#005C8E] text-xs font-bold transition-all duration-200 cursor-pointer block uppercase tracking-widest active:scale-[0.99]"
                    >
                      CONNECT NOW
                    </Link>
                  </div>
                </motion.div>
              )}
              {visibleTherapists.map(({ therapist, nextSlot }, index) => (
                <motion.div
                  key={therapist.id}
                  initial={false}
                  animate={{
                    opacity: 1,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: 'easeOut',
                  }}
                  className="flex flex-col h-full"
                >
                  <TherapistCard therapist={therapist} nextSlot={nextSlot} priority={index < 6} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {visibleTherapists.length === 0 && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              className="w-full py-20 bg-white border border-slate-100 rounded-3xl text-center space-y-5 shadow-sm"
            >
              <div className="w-16 h-16 bg-blue-50 text-[#0073B1] rounded-full flex items-center justify-center mx-auto shadow-sm">
                <SlidersHorizontal className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-800">No Therapists Found</h3>
                <p className="text-slate-450 text-xs max-w-sm mx-auto font-medium leading-relaxed">
                  We couldn't find any therapist matching your current search filters. Try adjusting your
                  filters or resetting them.
                </p>
              </div>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 bg-[#0073B1] text-white hover:bg-[#005C8E] rounded-full text-xs font-bold transition-all shadow-md shadow-blue-500/10 cursor-pointer"
              >
                Reset All Filters
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
