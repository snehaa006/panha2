import { Link } from 'react-router'
import { Award, CalendarDays, CircleCheck, Clock, Languages, ShieldCheck, User } from 'lucide-react'
import { BookingDialog } from '@/components/booking/BookingDialog'
import type { NextSlot } from '@/lib/schedule'
import type { TherapistProfile } from '@/lib/types'

interface TherapistCardProps {
  therapist: TherapistProfile
  nextSlot: NextSlot | null
  priority?: boolean
}

export default function TherapistCard({ therapist, nextSlot, priority = false }: TherapistCardProps) {
  const imageTitle = `${therapist.full_name} – ${therapist.title} on Panha`
  const sessionsLabel = `${therapist.sessionsCount} Sessions`
  const specialties = therapist.specialties.length > 0 ? therapist.specialties : therapist.tags
  const visibleSpecialties = specialties.slice(0, 3)
  const hiddenCount = specialties.length - 3

  return (
    <div className="group flex flex-col h-full bg-white rounded-[1.5rem] md:rounded-[2rem] p-4 md:p-5 border border-slate-200/70 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.06)] hover:shadow-xl hover:border-blue-200/60 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
      <div className="flex gap-3.5 md:gap-4 mb-2.5">
        <figure className="relative w-[105px] h-[125px] sm:w-[115px] sm:h-[135px] md:w-[125px] md:h-[140px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shrink-0 shadow-xs group-hover:border-blue-200 transition-colors">
          <img
            src={therapist.avatar_url ?? '/assets/person.png'}
            alt={imageTitle}
            title={imageTitle}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading={priority ? 'eager' : 'lazy'}
          />
          <figcaption className="sr-only">{imageTitle}</figcaption>
        </figure>
        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
          <div>
            <div className="flex items-center gap-1.5 min-w-0">
              <h3 className="text-[14.5px] md:text-base font-extrabold text-slate-900 group-hover:text-[#0073B1] transition-colors truncate leading-tight">
                {therapist.full_name}
              </h3>
              <span className="inline-flex shrink-0" title="Verified Psychologist">
                <CircleCheck className="w-4 h-4 text-emerald-600 fill-emerald-500/15" />
              </span>
            </div>
            <p className="text-[10.5px] md:text-[11px] font-semibold text-slate-500 truncate mt-0.5 mb-1.5">
              {therapist.title}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-blue-50 border border-blue-100 rounded-md text-[9px] md:text-[10px] font-bold text-[#0073B1]">
                <Award className="w-3 h-3 shrink-0" />
                <span>{therapist.experienceYears}</span>
              </div>
              <div className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-emerald-50 border border-emerald-100 rounded-md text-[9px] md:text-[10px] font-bold text-emerald-700">
                <CalendarDays className="w-3 h-3 shrink-0" />
                <span>{sessionsLabel}</span>
              </div>
            </div>
            {therapist.languages.length > 0 && (
              <div className="flex items-center gap-1 mb-1.5 text-slate-500">
                <Languages className="w-3 h-3 text-slate-400 shrink-0" />
                <span className="text-[10px] md:text-[11px] font-medium text-slate-600 truncate">
                  {therapist.languages.join(' • ')}
                </span>
              </div>
            )}
          </div>
          {visibleSpecialties.length > 0 && (
            <div className="flex flex-wrap gap-1 w-full pt-0.5 h-[44px] md:h-[48px] overflow-hidden content-start">
              {visibleSpecialties.map((item, index) => (
                <span
                  key={index}
                  className="px-1.5 py-0.5 bg-slate-50 text-slate-700 text-[9px] md:text-[10px] font-semibold rounded-md border border-slate-200/80 whitespace-nowrap"
                >
                  {item}
                </span>
              ))}
              {hiddenCount > 0 && (
                <span className="px-1.5 py-0.5 bg-blue-50/80 text-[#0073B1] text-[9px] md:text-[10px] font-bold rounded-md border border-blue-100/90 whitespace-nowrap">
                  +{hiddenCount}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
      <p className="text-[11.5px] md:text-xs text-slate-600 line-clamp-2 h-[34px] md:h-[38px] leading-relaxed font-normal mb-2.5">
        {therapist.short_bio}
      </p>
      <div className="mt-auto">
        <div className="flex items-center justify-between py-2 border-t border-slate-100 text-xs">
          <div
            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${nextSlot?.isToday ? 'text-emerald-700 bg-emerald-50 border-emerald-100/90' : nextSlot?.isTomorrow ? 'text-blue-700 bg-blue-50 border-blue-100/90' : 'text-slate-700 bg-slate-50 border-slate-200/90'}`}
          >
            {nextSlot?.isToday ? (
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
            ) : (
              <Clock
                className={`w-3 h-3 shrink-0 ${nextSlot?.isTomorrow ? 'text-[#0073B1]' : 'text-slate-400'}`}
              />
            )}
            <span className="truncate max-w-[145px] sm:max-w-none">
              {nextSlot?.label ?? 'Available on App'}
            </span>
          </div>
          <div className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span>100% Private</span>
          </div>
        </div>
        <div className="pt-2.5 border-t border-slate-100 flex gap-2.5 items-center justify-between">
          <Link to={`/${therapist.slug}`} className="flex-1">
            <button className="w-full px-3 py-2.5 rounded-xl bg-white text-slate-700 hover:bg-slate-50 hover:text-[#0073B1] text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 border border-slate-200 hover:border-[#0073B1]/30 group/btn">
              <User className="w-3.5 h-3.5 text-slate-400 group-hover/btn:text-[#0073B1] transition-colors" />
              <span>Profile</span>
            </button>
          </Link>
          <BookingDialog
            therapist={therapist}
            trigger={
              <button className="flex-[1.4] w-full text-center py-2.5 rounded-xl bg-primary hover:bg-[#005C8E] text-white shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer active:scale-95 flex items-center justify-center gap-1.5 border border-transparent">
                <CalendarDays className="w-3.5 h-3.5 shrink-0" />
                <span>Book Session</span>
              </button>
            }
          />
        </div>
      </div>
    </div>
  )
}
