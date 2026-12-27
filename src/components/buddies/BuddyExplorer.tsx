import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Check, ChevronDown, Search, SlidersHorizontal, Users, X } from 'lucide-react'
import BuddyCard from '@/components/buddies/BuddyCard'
import type { BuddyProfile } from '@/lib/types'

const challengeFilters = [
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

interface BuddyExplorerProps {
  buddies: BuddyProfile[]
}

export default function BuddyExplorer({ buddies }: BuddyExplorerProps) {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const visibleBuddies = useMemo(
    () =>
      buddies.filter((item) => {
        const haystack = [
          item.full_name,
          item.short_bio,
          item.about_experience ?? '',
          ...item.tags,
          ...item.languages,
        ]
          .join(' ')
          .toLowerCase()
        if (activeFilter !== 'all') {
          const filter = challengeFilters.find((item2) => item2.id === activeFilter)
          if (
            filter &&
            filter.keywords.length > 0 &&
            !filter.keywords.some((item2) => haystack.includes(item2.toLowerCase()))
          )
            return false
        }
        if (query.trim()) {
          const needle = query.toLowerCase().trim()
          if (!haystack.includes(needle)) return false
        }
        return true
      }),
    [buddies, query, activeFilter],
  )
  return (
    <div className="w-full pt-3.5 sm:pt-4 pb-16">
      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex sm:hidden p-1 bg-slate-100 rounded-full shrink-0 shadow-inner w-full mx-auto mb-2">
              <div className="flex-1 flex items-center justify-center gap-2 px-6 py-2 bg-[#0073B1] text-white rounded-full shadow-md font-bold text-sm cursor-default">
                <Users size={16} />
                <span>Buddy</span>
              </div>
              <Link
                to="/therapist"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-2 text-slate-600 hover:text-slate-900 hover:bg-white/50 rounded-full font-bold text-sm transition-all"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#0073B1]"
                >
                  <path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z" />
                </svg>
                <span>Therapist</span>
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight whitespace-nowrap">
                Find Your Buddy
              </h1>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#44C117] animate-pulse" />
                <span>
                  {visibleBuddies.length}
                  {' Live Now'}
                </span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              One Call Away — You're Not Alone. Connect with buddies who understand what you are going
              through.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-2 relative">
              <div className="relative w-full sm:w-56 lg:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search buddies..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-slate-200/90 focus:border-[#0073B1] focus:ring-4 focus:ring-blue-500/10 text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 shadow-2xs outline-none transition-all"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 hover:bg-slate-100 rounded-full transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="relative shrink-0">
                <button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className={`h-9 px-3 sm:px-3.5 rounded-full flex items-center justify-center gap-1.5 text-xs font-bold transition-all cursor-pointer border shadow-2xs ${activeFilter !== 'all' ? 'bg-[#0073B1] text-white border-[#0073B1] shadow-sm shadow-blue-500/20' : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90 hover:border-slate-300'}`}
                  title="Filter by challenge"
                  aria-label="Filter buddies"
                >
                  {activeFilter === 'all' ? (
                    <>
                      <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
                      <span className="hidden sm:inline">Filter</span>
                      <ChevronDown
                        className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${isFilterOpen ? 'rotate-180' : ''}`}
                      />
                    </>
                  ) : (
                    <>
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline max-w-[120px] truncate">
                        {challengeFilters.find((item) => item.id === activeFilter)?.label}
                      </span>
                      <span
                        onClick={(event) => {
                          event.stopPropagation()
                          setActiveFilter('all')
                        }}
                        className="hover:bg-white/20 p-0.5 rounded-full ml-0.5 cursor-pointer"
                        title="Clear filter"
                      >
                        <X className="w-3 h-3" />
                      </span>
                    </>
                  )}
                </button>
                {isFilterOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsFilterOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 w-64 sm:w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl py-2 z-50 max-h-80 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="px-3.5 py-2 border-b border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                          Filter by Challenge
                        </span>
                        {activeFilter !== 'all' && (
                          <button
                            onClick={() => {
                              setActiveFilter('all')
                              setIsFilterOpen(false)
                            }}
                            className="text-[11px] font-bold text-[#0073B1] hover:underline cursor-pointer"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                      <div className="py-1">
                        {challengeFilters.map((item) => {
                          const isSelected = activeFilter === item.id
                          return (
                            <button
                              key={item.id}
                              onClick={() => {
                                setActiveFilter(item.id)
                                setIsFilterOpen(false)
                              }}
                              className={`w-full text-left px-3.5 py-2 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${isSelected ? 'bg-blue-50/70 text-[#0073B1] font-bold' : 'text-slate-700 hover:bg-slate-50'}`}
                            >
                              <span className="truncate">{item.label}</span>
                              {isSelected && <Check className="w-4 h-4 text-[#0073B1] shrink-0" />}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        {activeFilter !== 'all' && (
          <div className="flex items-center gap-2 mb-4 px-1 text-xs text-slate-600">
            <span>Filtered by:</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0073B1] font-bold border border-blue-100 shadow-2xs">
              <span>{challengeFilters.find((item) => item.id === activeFilter)?.label}</span>
              <button
                onClick={() => setActiveFilter('all')}
                className="hover:text-red-500 transition-colors ml-0.5 cursor-pointer p-0.5"
                aria-label="Remove topic filter"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
            <span className="text-slate-400">
              ({visibleBuddies.length}
              {' found)'}
            </span>
          </div>
        )}
        <div className="scroll-mt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {visibleBuddies.map((item, index) => (
              <div key={item.id} className="h-full cursor-pointer">
                <BuddyCard buddy={item} priority={index < 16} />
              </div>
            ))}
            {visibleBuddies.length === 0 && (
              <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#0073B1] flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Search className="w-8 h-8 text-[#0073B1]" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">No buddies found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                  {query
                    ? `No results for "${query}". Try a different name or challenge.`
                    : 'No buddies match the selected filter.'}
                </p>
                <button
                  onClick={() => {
                    setQuery('')
                    setActiveFilter('all')
                  }}
                  className="px-6 py-2 bg-[#0073B1] text-white rounded-full text-xs font-bold hover:bg-[#005C8E] transition-all shadow-md shadow-blue-500/20 cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
          {visibleBuddies.length > 0 && (
            <div className="mt-12 flex items-center justify-center border-t border-slate-200/70 pt-6">
              <p className="text-xs sm:text-sm font-semibold text-slate-500">
                {'Showing all '}
                <span className="font-bold text-slate-800">{visibleBuddies.length}</span>
                {' buddies • All Live Now'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
