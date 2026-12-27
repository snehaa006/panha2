import { Link } from 'react-router'
import { Heart } from 'lucide-react'
import { APP_DOWNLOAD_URL } from '@/lib/constants'
import type { BuddyProfile } from '@/lib/types'

interface BuddyCardProps {
  buddy: BuddyProfile
  priority?: boolean
}

/** Tidy up punctuation in user-written bios. */
function cleanBio(bio: string): string {
  return bio
    .replace(/["'“”‘’«»„]/g, '')
    .replace(/\s*;\s*/g, ', ')
    .replace(/,\s*,+/g, ', ')
    .replace(/,\s*\./g, '.')
    .replace(/::+/g, ':')
    .replace(/\.([a-zA-Z])/g, '. $1')
    .replace(/\s+/g, ' ')
    .trim()
}

export default function BuddyCard({ buddy, priority = false }: BuddyCardProps) {
  const imageTitle = `${buddy.full_name} – Panha Trained Peer Listener Buddy`

  return (
    <div className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-slate-100/90 bg-white shadow-md shadow-slate-200/40 transition-all duration-300 hover:border-blue-100/60 hover:shadow-xl hover:shadow-blue-100/60 sm:hover:-translate-y-1">
      <figure className="relative h-[180px] min-[400px]:h-[200px] w-full shrink-0 bg-gradient-to-br from-blue-50 to-slate-100 sm:h-[220px]">
        <img
          src={buddy.avatar_url ?? '/assets/person.png'}
          alt={imageTitle}
          title={imageTitle}
          width={400}
          height={220}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <figcaption className="sr-only">{imageTitle}</figcaption>
        <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 flex items-center gap-1 sm:gap-1.5 rounded-full border border-white/60 bg-white/90 px-2 py-0.5 sm:px-2.5 sm:py-1 shadow-sm backdrop-blur-md">
          <span
            className={`block h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0 rounded-full ${buddy.is_online ? 'animate-pulse bg-[#44C117] shadow-[0_0_6px_rgba(68,193,23,0.7)]' : 'bg-slate-400'}`}
          />
          <span className="text-[9px] sm:text-[10px] font-bold tracking-tight text-slate-700">
            {buddy.is_online ? 'Live' : 'Offline'}
          </span>
        </div>
        <div className="pointer-events-none absolute inset-0 ring-1 ring-black/5 ring-inset" />
      </figure>
      <div className="flex flex-1 flex-col p-2.5 sm:p-4 md:p-5">
        <div className="mb-1.5 sm:mb-2 flex items-center justify-between gap-1.5">
          <h3
            className="truncate text-[15px] sm:text-lg md:text-xl font-extrabold tracking-tight text-slate-800"
            title={buddy.full_name}
          >
            {buddy.full_name}
          </h3>
          <span className="shrink-0 rounded-md bg-blue-50/80 px-2 py-0.5 text-[11px] sm:text-xs font-bold text-[#0F9BE1]">
            Buddy
          </span>
        </div>
        <div className="mb-2 sm:mb-3">
          <p className="line-clamp-3 text-[11.5px] sm:text-[13px] leading-relaxed font-medium text-slate-600">
            {cleanBio(buddy.short_bio)}
          </p>
        </div>
        <div className="mt-auto">
          <div className="flex items-center justify-between gap-1.5 sm:gap-2.5 border-t border-slate-100 pt-2.5 sm:pt-3.5">
            <Link
              to={`/${buddy.slug}`}
              className="flex-1 min-w-0"
              aria-label={`View ${buddy.full_name}'s profile`}
            >
              <button className="group/btn flex w-full items-center justify-center gap-1 sm:gap-1.5 rounded-xl border border-slate-200 bg-white px-1.5 py-2 sm:px-3 sm:py-2.5 text-[11.5px] sm:text-sm font-bold text-slate-700 transition-all duration-200 hover:border-[#0F9BE1]/30 hover:bg-slate-50 hover:text-[#0F9BE1]">
                <Heart className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-slate-400 transition-colors group-hover/btn:text-[#0F9BE1]" />
                <span className="whitespace-nowrap">Profile</span>
              </button>
            </Link>
            <div className="flex-1 sm:flex-[1.2] min-w-0">
              <a
                href={APP_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center rounded-xl bg-[#0F9BE1] py-2 sm:py-2.5 px-1.5 sm:px-3 text-[11.5px] sm:text-sm font-bold text-white transition hover:bg-[#0e8ccb] whitespace-nowrap shadow-sm shadow-[#0F9BE1]/20 active:scale-95 text-center"
              >
                Talk Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
