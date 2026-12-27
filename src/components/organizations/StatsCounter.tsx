import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function AnimatedNumber({ target }: { target: string }) {
  const [display, setDisplay] = useState('0')
  const numberRef = useRef<HTMLDivElement>(null)
  const hasRun = useRef(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true
          const match = target.match(/^([0-9,.]+)(.*)$/)
          if (!match) return void setDisplay(target)
          const digits = match[1].replace(/,/g, '')
          const tail = match[2]
          const end = parseFloat(digits)
          if (isNaN(end)) return void setDisplay(target)
          const hasCommas = match[1].includes(',')
          const step = end / 60
          let value = 0
          const timer = setInterval(() => {
            if ((value += step) >= end) {
              const formatted = hasCommas ? end.toLocaleString('en-IN') : end.toString()
              setDisplay(`${formatted}${tail}`)
              clearInterval(timer)
            } else {
              const rounded = Math.floor(value)
              const formatted = hasCommas ? rounded.toLocaleString('en-IN') : rounded.toString()
              setDisplay(`${formatted}${tail}`)
            }
          }, 30)
        }
      },
      {
        threshold: 0.4,
      },
    )
    if (numberRef.current) observer.observe(numberRef.current)
    return () => observer.disconnect()
  }, [target])
  return (
    <div ref={numberRef} className="text-4xl font-bold text-primary md:text-5xl">
      {display}
    </div>
  )
}
interface StatsCounterProps {
  stats: { value: string; suffix?: string; label: string }[]
  bgClass?: string
}

export function StatsCounter({ stats, bgClass = 'bg-white' }: StatsCounterProps) {
  return (
    <section className={`w-full ${bgClass} py-14`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: 0.1 * index,
              }}
              className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <AnimatedNumber target={`${item.value}${item.suffix ?? ''}`} />
              <div className="mt-2 text-sm text-muted-foreground">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
