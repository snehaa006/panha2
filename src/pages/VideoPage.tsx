import { useParams } from 'react-router'
import { videoStories } from '@/data/videos'
import NotFoundPage from '@/pages/NotFoundPage'
import { Actions, Page, Posters, Section, To } from '@/site/blocks'

/** `/videos/:slug` */
export default function VideoPage() {
  const { slug } = useParams()
  const video = videoStories.find((story) => story.slug === slug)
  if (!video) return <NotFoundPage />

  return (
    <Page>
      <article className="b-wrap b-video">
        <div>
          <To className="b-back" href="/videos">
            ← All Community Stories
          </To>
          <p className="b-badge">Panha Community Story</p>
          <h1>{video.title}</h1>
          <blockquote>“{video.quote}”</blockquote>
          <p>{video.description}</p>
          <Actions
            items={[
              { label: 'Talk to a Buddy Anonymously', href: '/buddies' },
              { label: 'Book a Psychologist', href: '/therapist' },
            ]}
          />
        </div>
        <video
          key={video.slug}
          src={video.videoUrl}
          poster={video.thumbnailUrl}
          controls
          playsInline
          preload="metadata"
          aria-label={video.title}
        />
      </article>
      <Section title="More Panha Community Stories">
        <Posters except={video.slug} isQuoted />
      </Section>
    </Page>
  )
}
