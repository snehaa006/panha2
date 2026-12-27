import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Stars from '@/shared/Stars'
import SiteLink from '@/shared/SiteLink'
import { reviews } from '@/shared/content'
import { scene } from '../assets'

type Review = (typeof reviews.rows)[number][number]

/** Deal the reviews into columns of about equal height, longest text weighing most. */
const columns = reviews.rows.flat().reduce<{ height: number; items: Review[] }[]>(
  (dealt, review) => {
    const shortest = dealt.reduce((a, b) => (b.height < a.height ? b : a))
    shortest.items.push(review)
    shortest.height += 150 + review.text.length
    return dealt
  },
  Array.from({ length: 4 }, () => ({ height: 0, items: [] })),
)

function Column({ items }: { items: Review[] }) {
  return (
    <ul>
      {items.map((review) => (
        <li key={review.name}>
          <Stars count={review.stars} />
          <p>{review.text}</p>
          <footer>
            <b>{review.name}</b>
            <time>{review.date}</time>
          </footer>
        </li>
      ))}
    </ul>
  )
}

export default function Reviews() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const view = useScroll({ target: sceneRef, offset: ['start end', 'end start'] }).scrollYProgress
  const drift = useTransform(view, [0, 1], ['-46%', '34%'])

  return (
    <section>
      <div ref={sceneRef} className="pr-panel pr-moon">
        <div className="pr-moon-scene">
          <img src={scene('moon')} alt="" loading="lazy" />
          <div className="pr-moon-window">
            <motion.img src={scene('cloud-1')} alt="" loading="lazy" style={{ x: drift }} />
            <h2>{reviews.title}</h2>
            <Button asChild className="pr-btn">
              <SiteLink href={reviews.primary.href}>{reviews.primary.label}</SiteLink>
            </Button>
            <SiteLink className="pr-link" href={reviews.secondary.href}>
              {reviews.secondary.label}
            </SiteLink>
          </div>
        </div>
      </div>
      <div className="pr-wrap pr-reviews">
        {columns.map((column) => (
          <Column key={column.items[0].name} items={column.items} />
        ))}
      </div>
    </section>
  )
}
