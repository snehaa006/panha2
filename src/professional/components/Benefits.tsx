import type { CSSProperties } from 'react'
import { benefits } from '@/shared/content'
import { scene } from '../assets'

const sculptures = ['letter', 'tea', 'umbrella', 'door', 'kites', 'plant']

/** Six folders that file themselves one in front of the other, leaving every tab readable. */
export default function Benefits() {
  return (
    <section className="pr-section pr-wrap">
      <h2>{benefits.title}</h2>
      <ul className="pr-folders" style={{ '--count': benefits.items.length } as CSSProperties}>
        {benefits.items.map((benefit, index) => (
          <li key={benefit.title} style={{ '--index': index } as CSSProperties}>
            <h3>{benefit.title}</h3>
            <div>
              <ul>
                {benefit.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <img src={scene(sculptures[index])} alt={benefit.alt} loading="lazy" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
