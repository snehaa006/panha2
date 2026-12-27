import { Opening, Page, Posters, Section } from '@/site/blocks'

export default function VideosPage() {
  return (
    <Page>
      <Opening art="video" title="See Panha in Action — Community Videos">
        <p className="b-lead">
          Real moments and perspectives from the Panha community on emotional well-being, peer support, and
          finding someone who genuinely listens.
        </p>
      </Opening>
      <Section>
        <Posters cta="Watch Story" />
      </Section>
    </Page>
  )
}
