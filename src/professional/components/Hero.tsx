import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { Button } from '@/components/ui/button'
import SiteLink from '@/shared/SiteLink'
import { hero } from '@/shared/content'
import { scene } from '../assets'

/** Where each worry hangs in the cloud: [left %, top %] on wide screens, then on phones. */
const places = [
  [14, 27, 9, 43],
  [80, 20, 66, 45],
  [27, 46, 11, 53],
  [74, 46, 63, 54],
  [9, 38, 36, 48.5],
  [83, 33, 36, 58],
]

function Thought({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const [left, top, phoneLeft, phoneTop] = places[index]
  const start = 0.04 + index * 0.025
  const x = useTransform(progress, [start, start + 0.32], ['0vw', left < 50 ? '-16vw' : '16vw'])
  const opacity = useTransform(progress, [start, start + 0.22], [1, 0])
  const filter = useTransform(progress, [start, start + 0.22], ['blur(0px)', 'blur(7px)'])
  return (
    <motion.li
      style={
        {
          x,
          opacity,
          filter,
          '--left': `${left}%`,
          '--top': `${top}%`,
          '--phone-left': `${phoneLeft}%`,
          '--phone-top': `${phoneTop}%`,
        } as object
      }
    >
      {hero.thoughts[index]}
    </motion.li>
  )
}

/** A room with two chairs. The cloud of worries that fills it clears as the page scrolls. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const isCalm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const scrolled = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.4 })
  // With reduced motion the scene stays at its opening frame.
  const opening = useMotionValue(0)
  const progress = isCalm ? opening : scrolled

  const zoom = useTransform(progress, [0, 1], [1, 1.2])
  const copyOpacity = useTransform(progress, [0.06, 0.3], [1, 0])
  const copyY = useTransform(progress, [0.06, 0.3], [0, -50])
  const copyEvents = useTransform(progress, (value) => (value > 0.24 ? 'none' : 'auto'))
  const cloudOpacity = useTransform(progress, [0.12, 0.58], [1, 0])
  const cloudLeft = useTransform(progress, [0, 0.6], ['0%', '-62%'])
  const cloudRight = useTransform(progress, [0, 0.6], ['0%', '62%'])
  const cloudScale = useTransform(progress, [0, 0.6], [1, 1.3])
  const brandOpacity = useTransform(progress, [0.4, 0.62], [0, 1])
  const brandY = useTransform(progress, [0.4, 0.82], ['95%', '0%'])
  const taglineOpacity = useTransform(progress, [0.68, 0.84], [0, 1])

  return (
    <section ref={ref} id="pr-hero" className={`pr-hero ${isCalm ? 'is-calm' : ''}`}>
      <div className="pr-hero-pin">
        <div className="pr-room">
          <motion.div className="pr-room-view" style={{ scale: zoom }}>
            <picture>
              <source media="(max-aspect-ratio: 9/10)" srcSet={scene('room-tall')} />
              <img
                src={scene('room-wide')}
                srcSet={`${scene('room-wide-small')} 1400w, ${scene('room-wide')} 2300w`}
                sizes="100vw"
                alt=""
                fetchPriority="high"
              />
            </picture>
            <div className="pr-brand">
              <motion.p
                className="pr-wordmark"
                style={isCalm ? undefined : { opacity: brandOpacity, y: brandY }}
              >
                {hero.brand}
              </motion.p>
              <motion.p className="pr-tagline" style={isCalm ? undefined : { opacity: taglineOpacity }}>
                {hero.tagline}
              </motion.p>
            </div>
            <picture>
              <source media="(max-aspect-ratio: 9/10)" srcSet={scene('chairs-tall')} />
              <img src={scene('chairs-wide')} alt="" />
            </picture>
          </motion.div>
          <motion.div className="pr-clouds" style={{ opacity: cloudOpacity }} aria-hidden="true">
            <motion.img
              className="pr-cloud-back"
              src={scene('cloud-2')}
              alt=""
              style={{ x: cloudRight, scale: cloudScale }}
            />
            <motion.img
              className="pr-cloud-left"
              src={scene('cloud-1')}
              alt=""
              style={{ x: cloudLeft, scale: cloudScale }}
            />
            <motion.img
              className="pr-cloud-right"
              src={scene('cloud-2')}
              alt=""
              style={{ x: cloudRight, scale: cloudScale }}
            />
          </motion.div>
          <motion.div
            className="pr-hero-copy"
            style={{ opacity: copyOpacity, y: copyY, pointerEvents: copyEvents }}
          >
            <h1>{hero.title}</h1>
            <Button asChild className="pr-btn">
              <SiteLink href={hero.cta.href}>{hero.cta.label}</SiteLink>
            </Button>
          </motion.div>
          <ul className="pr-thoughts">
            {hero.thoughts.map((thought, index) => (
              <Thought key={thought} index={index} progress={progress} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
