import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Benefit {
  color: string
  heading: string
  points: string[]
  img: string
  alt: string
}

function BenefitCard({ color, heading, points, img, alt }: Benefit) {
  return (
    <div
      className="flex flex-col w-[270px] sm:w-[300px] md:w-[320px] h-[410px] sm:h-[430px] justify-between rounded-3xl p-5 sm:p-6 text-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
      style={{
        backgroundColor: color,
      }}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">{heading}</h3>
        {points.length > 0 && (
          <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-white/90 leading-relaxed font-medium">
            {points.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white/70 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="w-full flex items-center justify-center pt-2">
        <img
          src={img}
          width={280}
          height={160}
          alt={alt}
          className="w-auto h-[140px] sm:h-[160px] object-contain drop-shadow-md transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </div>
    </div>
  )
}
const benefits: Benefit[] = [
  {
    color: '#212121',
    heading: 'Completely confidential',
    points: ['Your identity remains hidden', 'No personal data is shared', 'Secure and encrypted platform'],
    img: '/assets/confidential.png',
    alt: 'confidential image',
  },
  {
    color: '#3974D2',
    heading: 'Free Support Groups',
    points: [
      'Chat Support Groups',
      'Toxic Relationship, Drinking Habit, Need a Listener.... these types of groups.',
    ],
    img: '/assets/support-group.png',
    alt: 'support group image',
  },
  {
    color: '#64A9B9',
    heading: 'Buddy who understands your emotions',
    points: ['Listens your story and give you constructive feedback and solution for sure.'],
    img: '/assets/understand.png',
    alt: 'understand emotions image',
  },
  {
    color: '#CA414C',
    heading: 'No Judgement Policy',
    points: [
      "In Panha, we don't judge a person based on the experience they had in life..",
      'No judgement Policy',
    ],
    img: '/assets/nojudge.png',
    alt: 'no judgement image',
  },
  {
    color: '#EAB669',
    heading: 'Meet with Real people, with same experience as yours',
    points: ['Call or Chat with verified Degree holders in Psychology.', 'People who share same stories'],
    img: '/assets/real-people.png',
    alt: 'real people image',
  },
  {
    color: '#5A9597',
    heading: 'Free Weekly Skills enhancement Session',
    points: ['New Skill webinar every week'],
    img: '/assets/session.png',
    alt: 'session image',
  },
]
export default function BenefitsCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStartX, setDragStartX] = useState(0)
  const [dragScrollLeft, setDragScrollLeft] = useState(0)
  const updateScrollState = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    setCanScrollLeft(scroller.scrollLeft > 10)
    setCanScrollRight(scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 10)
    const card = scroller.querySelector<HTMLElement>('[data-card="true"]')
    const cardWidth = card ? card.offsetWidth + 16 : 300
    setActiveIndex(Math.max(0, Math.min(Math.round(scroller.scrollLeft / cardWidth), benefits.length - 1)))
  }, [])
  useEffect(() => {
    const scroller = scrollerRef.current
    if (scroller) {
      updateScrollState()
      scroller.addEventListener('scroll', updateScrollState, {
        passive: true,
      })
      window.addEventListener('resize', updateScrollState)
      return () => {
        scroller.removeEventListener('scroll', updateScrollState)
        window.removeEventListener('resize', updateScrollState)
      }
    }
  }, [updateScrollState])
  const scrollByCard = (direction: 'left' | 'right') => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const card = scroller.querySelector<HTMLElement>('[data-card="true"]')
    const cardWidth = card ? card.offsetWidth + 16 : 320
    scroller.scrollBy({
      left: direction === 'left' ? -cardWidth : cardWidth,
      behavior: 'smooth',
    })
  }
  return (
    <section className="w-full bg-white py-6 md:py-10">
      <div className="flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex w-full justify-between items-center pb-4 mb-2">
          <h2 className="max-sm:text-2xl text-3xl font-bold text-left text-slate-900">Benefits Of Panha</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollByCard('left')}
              disabled={!canScrollLeft}
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              aria-label="Previous Benefit"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollByCard('right')}
              disabled={!canScrollRight}
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              aria-label="Next Benefit"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div
          ref={scrollerRef}
          onMouseDown={(event) => {
            const scroller = scrollerRef.current
            if (scroller) {
              setIsDragging(true)
              setDragStartX(event.pageX - scroller.offsetLeft)
              setDragScrollLeft(scroller.scrollLeft)
            }
          }}
          onMouseMove={(event) => {
            if (!isDragging) return
            event.preventDefault()
            const scroller = scrollerRef.current
            if (!scroller) return
            const pointerX = event.pageX - scroller.offsetLeft
            scroller.scrollLeft = dragScrollLeft - (pointerX - dragStartX) * 1.5
          }}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-2 pb-4 cursor-grab active:cursor-grabbing select-none"
          style={{
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {benefits.map((item, index) => (
            <div key={index} data-card="true" className="snap-start shrink-0">
              <BenefitCard {...item} />
            </div>
          ))}
        </div>
        <div className="flex justify-center items-center gap-1.5 mt-4 sm:mt-6">
          {benefits.map((_, index) => (
            <button
              key={index}
              onClick={() =>
                ((slide) => {
                  const scroller = scrollerRef.current
                  if (!scroller) return
                  const card = scroller.querySelector<HTMLElement>('[data-card="true"]')
                  const cardWidth = card ? card.offsetWidth + 16 : 320
                  scroller.scrollTo({
                    left: slide * cardWidth,
                    behavior: 'smooth',
                  })
                })(index)
              }
              className={`h-2 rounded-full transition-all duration-300 ${activeIndex === index ? 'w-6 bg-[#0073B1]' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
