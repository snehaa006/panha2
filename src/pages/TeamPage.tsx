import { Opening, Page, Photo, Section } from '@/site/blocks'

export default function TeamPage() {
  return (
    <Page current="About Us">
      <Opening art="tea" title="Meet the Panha team">
        <p className="b-lead">Meet the people who are determined to solve global mental health at scale.</p>
      </Opening>
      <Section>
        <Photo src="/compressed/panha-iims-core-team.webp" alt="Panha Core Team and Leadership in India" />
      </Section>
      <Section
        title="Buddy Team"
        label="Buddies"
        text="Our dedicated Buddy Team provides continuous support and guidance to our community."
      >
        <div className="b-photos">
          <Photo
            src="/compressed/panha-peer-support-buddy-team.png"
            alt="Panha Trained Peer Support Buddy Team in India"
          />
          <Photo
            src="/compressed/panha-peer-support-buddy-team-2.jpg"
            alt="Panha Peer Listener Buddy Community Event"
          />
        </div>
      </Section>
    </Page>
  )
}
