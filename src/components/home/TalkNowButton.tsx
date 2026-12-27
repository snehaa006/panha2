import { ChevronRight } from 'lucide-react'
import { APP_DOWNLOAD_URL } from '@/lib/constants'

export default function TalkNowButton() {
  return (
    <a
      href={APP_DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Talk to a buddy now on Panha App"
      className="group relative inline-flex items-center justify-center px-5 py-2 sm:px-7 sm:py-3 md:px-8 md:py-3.5 rounded-full font-bold text-white bg-[#0073B1] hover:bg-[#005C8E] overflow-hidden shadow-md shadow-[#0073B1]/20 hover:shadow-xl hover:shadow-[#0073B1]/35 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-300 cursor-pointer whitespace-nowrap"
    >
      <span
        className="absolute top-0 left-[-100%] h-full w-[50%] bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-[25deg] group-hover:left-[200%] transition-all duration-700 ease-in-out pointer-events-none"
        aria-hidden="true"
      />
      <span className="relative flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base md:text-lg tracking-tight">
        Talk Now
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1 stroke-[2.5]" />
      </span>
    </a>
  )
}
