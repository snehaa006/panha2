import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { photo } from '@/shared/images'
import SiteLink from '@/shared/SiteLink'
import { app } from '@/shared/content'
import { scene } from '../assets'

const phones = [
  { name: 'topics', rise: 260 },
  { name: 'privacy', rise: 140 },
  { name: 'call', rise: 380 },
]

export function StoreLinks({ stores }: { stores: typeof app.stores }) {
  return (
    <div className="pr-stores">
      {stores.map((store) => (
        <SiteLink key={store.label} href={store.href}>
          <small>{store.small}</small>
          {store.label}
        </SiteLink>
      ))}
    </div>
  )
}

function Phone({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const { name, rise } = phones[index]
  const isCalm = useReducedMotion()
  const y = useTransform(progress, [0.12, 0.6], [rise, 0])
  return (
    <motion.img
      src={photo(`phone-${name}`)}
      alt={app.phones[index]}
      width={366}
      height={765}
      loading="lazy"
      style={isCalm ? undefined : { y }}
    />
  )
}

type AppCopy = Pick<typeof app, 'title' | 'text' | 'stores' | 'closing'>

/** The phones climb out of the clouds as the panel scrolls in. */
export default function AppPanel({ copy = app }: { copy?: AppCopy }) {
  const ref = useRef<HTMLElement>(null)
  const isCalm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.5 })
  const toLeft = useTransform(progress, [0, 1], ['12%', '-12%'])
  const toRight = useTransform(progress, [0, 1], ['-12%', '12%'])

  return (
    <section ref={ref} className="pr-panel pr-app">
      <div className="pr-app-copy">
        <h2>{copy.title}</h2>
        <p>{copy.text}</p>
        <StoreLinks stores={copy.stores} />
        <p className="pr-app-closing">{copy.closing}</p>
      </div>
      <div className="pr-phones">
        {phones.map((phone, index) => (
          <Phone key={phone.name} index={index} progress={progress} />
        ))}
      </div>
      <motion.img className="pr-mist" src={scene('cloud-2')} alt="" style={{ x: isCalm ? 0 : toLeft }} />
      <motion.img className="pr-mist" src={scene('cloud-1')} alt="" style={{ x: isCalm ? 0 : toRight }} />
    </section>
  )
}
