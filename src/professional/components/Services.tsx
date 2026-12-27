import { useRef, type PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import SiteLink from '@/shared/SiteLink'
import { services } from '@/shared/content'
import { scene } from '../assets'
import Statement from './Statement'

const sculptures = ['buddy', 'session', 'anon'] as const
/** Views of each sculpture, stacked top to bottom in one image. */
const VIEWS = 17

function ServiceCard({ index }: { index: number }) {
  const service = services.items[index]
  const ref = useRef<HTMLLIElement>(null)
  const isCalm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const pointer = useMotionValue(0)
  const lean = useSpring(pointer, { stiffness: 90, damping: 18 })
  // Scrolling walks the reader around the sculpture; the pointer turns it a little further.
  const y = useTransform(() => {
    const turn = isCalm ? 0.35 : scrollYProgress.get() + lean.get()
    const view = Math.round(Math.min(1, Math.max(0, turn)) * (VIEWS - 1))
    return `${(-100 * view) / VIEWS}%`
  })

  const handlePointerMove = (event: PointerEvent<HTMLLIElement>) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    pointer.set(((event.clientX - box.left) / box.width - 0.5) * 0.9)
  }

  return (
    <li
      ref={ref}
      className={`pr-service is-${sculptures[index]}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => pointer.set(0)}
    >
      <div className="pr-sculpture">
        <motion.img src={scene(`turn-${sculptures[index]}`)} alt={service.alt} style={{ y }} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <blockquote>{service.quote}</blockquote>
      <div className="pr-service-foot">
        <Button asChild className={`pr-btn ${index === 0 ? 'pr-btn-light' : ''}`}>
          <SiteLink href={service.cta.href}>{service.cta.label}</SiteLink>
        </Button>
        <span>{service.meta}</span>
      </div>
    </li>
  )
}

export default function Services() {
  return (
    <section className="pr-section pr-wrap">
      <header className="pr-services-head">
        <h2>{services.title}</h2>
        <Statement text={services.intro} />
      </header>
      <ul className="pr-services">
        {services.items.map((service, index) => (
          <ServiceCard key={service.title} index={index} />
        ))}
      </ul>
    </section>
  )
}
