import { useState } from 'react'
import { Play } from 'lucide-react'
import { photo } from '@/shared/images'
import SiteLink from '@/shared/SiteLink'
import { stories } from '@/shared/content'

/** Quotes on one side, a deck of videos on the other. Choosing a quote brings its video to the front. */
export default function Stories() {
  const [active, setActive] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const count = stories.items.length

  const show = (index: number) => {
    if (index === active) return
    setActive(index)
    setIsPlaying(false)
  }

  return (
    <section className="pr-panel pr-stories">
      <h2>{stories.title}</h2>
      <ul className="pr-quotes">
        {stories.items.map((story, index) => (
          <li key={story.title} className={index === active ? 'is-active' : ''}>
            <button type="button" aria-pressed={index === active} onClick={() => show(index)}>
              {story.quote}
            </button>
            <SiteLink className="pr-link" href={story.link.href}>
              {story.link.label}
            </SiteLink>
          </li>
        ))}
      </ul>
      <ul className="pr-deck">
        {stories.items.map((story, index) => {
          const depth = (index - active + count) % count
          return (
            <li key={story.title} data-depth={depth} inert={depth > 2}>
              {depth === 0 && isPlaying ? (
                <video
                  src={story.video}
                  poster={photo(`story-${index + 1}`)}
                  controls
                  autoPlay
                  playsInline
                  aria-label={story.title}
                />
              ) : (
                <>
                  <img src={photo(`story-${index + 1}`)} alt={story.title} loading="lazy" />
                  <button
                    type="button"
                    aria-label={`Play: ${story.title}`}
                    onClick={() => {
                      setActive(index)
                      setIsPlaying(true)
                    }}
                  >
                    <span>
                      <Play size="1.5rem" fill="currentColor" strokeWidth={0} />
                    </span>
                  </button>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
