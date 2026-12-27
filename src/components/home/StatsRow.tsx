import { useEffect, useRef, useState } from 'react'
import { BadgeCheck, Clock, Smile, Users } from 'lucide-react'

const TARGETS = [18, 1, 45, 4.5]
export default function StatsRow() {
  const [stats, setStats] = useState([
    {
      value: TARGETS[0],
      suffix: 'K+',
      label: 'Communities',
      Icon: Users,
      bgClass: 'bg-[#C850F2]',
      shadowClass: 'bg-[#9824C2]',
      textClass: 'text-[#9824C2]',
    },
    {
      prefix: '< ',
      value: TARGETS[1],
      suffix: ' Min',
      label: 'Wait Time',
      Icon: Clock,
      bgClass: 'bg-[#1CB0F6]',
      shadowClass: 'bg-[#0B6B96]',
      textClass: 'text-[#0B6B96]',
    },
    {
      value: TARGETS[2],
      suffix: '+',
      label: (
        <>
          <span className="hidden sm:inline">{'Verified '}</span>Buddies
        </>
      ),
      Icon: BadgeCheck,
      bgClass: 'bg-[#58CC02]',
      shadowClass: 'bg-[#317002]',
      textClass: 'text-[#317002]',
    },
    {
      value: TARGETS[3],
      suffix: '',
      label: (
        <>
          <span className="hidden sm:inline">{'Average '}</span>
          <span className="sm:hidden">{'Avg '}</span>Rating
        </>
      ),
      Icon: Smile,
      bgClass: 'bg-[#FFC800]',
      shadowClass: 'bg-[#8F6900]',
      textClass: 'text-[#8F6900]',
    },
  ])
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.05,
      },
    )
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!isVisible) return
    let step = 0
    const timer = setInterval(() => {
      const ratio = Math.min(++step / 45, 1)
      setStats((prev) =>
        prev.map((item, index) => {
          if (index === 1 || index === 3) return item
          const target = TARGETS[index]
          return {
            ...item,
            value: step >= 45 ? target : Math.floor(target * ratio),
          }
        }),
      )
      if (step >= 45) clearInterval(timer)
    }, 1500 / 45)
    return () => clearInterval(timer)
  }, [isVisible])
  return (
    <div
      ref={containerRef}
      className="flex flex-row flex-nowrap items-baseline justify-between sm:justify-center gap-1.5 min-[375px]:gap-2 sm:gap-8 xl:gap-[100px] pt-1.5 sm:pt-3 pb-3 sm:pb-6 px-2 sm:px-4 w-full max-w-6xl mx-auto"
    >
      {stats.map((item, index) => (
        <div
          key={index}
          className="flex flex-col items-center flex-1 max-w-[90px] sm:max-w-[200px] group cursor-pointer"
        >
          <div className="relative w-12 h-12 min-[375px]:w-14 min-[375px]:h-14 sm:w-20 sm:h-20 mb-2 sm:mb-5">
            <div
              className={`absolute inset-0 ${item.shadowClass} rounded-2xl sm:rounded-[24px] translate-y-1 sm:translate-y-2`}
            />
            <div
              className={`absolute inset-0 ${item.bgClass} rounded-2xl sm:rounded-[24px] flex items-center justify-center transform transition-transform duration-200 group-hover:translate-y-[2px] sm:group-hover:translate-y-1 active:translate-y-1 sm:active:translate-y-2`}
            >
              <item.Icon
                className="text-white w-6 h-6 min-[375px]:w-7 min-[375px]:h-7 sm:w-10 sm:h-10 drop-shadow-sm"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="w-full text-center mt-1 sm:mt-2 flex flex-col items-center">
            <div className={`text-sm sm:text-2xl font-bold font-mono tracking-tight ${item.textClass}`}>
              {item.prefix}
              {item.value}
              {item.suffix}
            </div>
            <div className="text-[0.6rem] sm:text-sm font-semibold text-gray-500 uppercase tracking-widest sm:tracking-wider mt-1 sm:mt-2 text-center leading-tight whitespace-nowrap">
              {item.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
