import { Link } from 'react-router'
import { BadgeCheck } from 'lucide-react'
import CompareTable from '@/directory/CompareTable'
import type { GuideCopy } from '@/directory/content'
import { scene } from '../../assets'
import Questions from '../profile/Questions'

interface GuideProps {
  copy: GuideCopy
  /** One sculpture per point of the introduction. */
  sculptures: string[]
}

/** What follows the list: how it works, which kind of help fits, further reading and questions. */
export default function Guide({ copy, sculptures }: GuideProps) {
  const { guide, compare, guides, faq } = copy
  return (
    <>
      <section className="pr-panel pr-guide">
        <header>
          <h2>{guide.title}</h2>
          <div>
            <p className="pr-guide-badge">
              <BadgeCheck size="1.3125rem" strokeWidth={1.9} />
              {guide.badge}
            </p>
            <p>{guide.text}</p>
          </div>
        </header>
        <ul>
          {guide.points.map((point, index) => (
            <li key={point.title}>
              <img src={scene(sculptures[index])} alt="" loading="lazy" />
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="pr-section pr-wrap">
        <header className="pr-compare-head">
          <h2>{compare.title}</h2>
          <p>{compare.text}</p>
        </header>
        <CompareTable copy={compare} />
      </section>

      {guides.map((list) => (
        <section key={list.title} className="pr-section pr-wrap pr-split">
          <header>
            <h2>{list.title}</h2>
            <p>{list.text}</p>
          </header>
          <ul className="pr-reading">
            {list.links.map((link) => (
              <li key={link.label}>
                <Link to={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <Questions copy={faq} />
    </>
  )
}
