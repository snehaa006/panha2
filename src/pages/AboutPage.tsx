import { Closing } from '@/professional/kit'
import { Actions, Links, Note, Opening, Page, Points, Section, To, Words } from '@/site/blocks'

const voices = ["It's okay to not be okay.", "It's okay to need someone.", "It's okay to ask for help."]

const concerns = [
  'Breakup & Heartbreak',
  'Family Issues',
  'Anxiety & Overthinking',
  'Academic Pressure',
  'Stress & Burnout',
  'Low Self-Esteem',
  'Loneliness',
  'Depression & More...',
]

export default function AboutPage() {
  return (
    <Page current="About Us">
      <Opening
        art="bench"
        title={
          <>
            Everyone smiles. <br />
            Not everyone is okay.
          </>
        }
      >
        <p className="b-lead">If no one is with you, your Buddy is here.</p>
        <p>PANHA is India's fastest peer-support network where you get a caring Buddy within minutes.</p>
        <Actions items={[{ label: 'Need a Buddy? Book a Session', href: '/buddies' }]} />
        <p className="b-aside">Be part of a 20,000+ strong community that cares</p>
      </Opening>

      <Section
        tone="night"
        text="Feeling overwhelmed? Breakup? Family pressure? Anxiety? Loneliness? Overthinking everything?"
      >
        <Words items={voices} />
      </Section>

      <Section
        title="Talk to someone who truly listens"
        text="Connect with a caring Buddy, or consult a Psychologist for deeper support."
      >
        <Points
          items={[
            {
              art: 'anonymous',
              title: 'Chat Anonymously',
              text: 'Express your feelings without revealing your identity. Safe and secure.',
            },
            {
              art: 'call',
              title: 'Talk to a Trained Buddy',
              text: "Get empathetic peer support from someone who understands what you're going through.",
            },
            {
              art: 'room',
              title: 'Connect with Psychologists',
              text: 'Access professional counselling sessions for deeper clinical support and healing.',
            },
          ]}
        />
        <p className="b-promise">
          <b>100% Anonymous. 100% Confidential. 100% Judgement-free.</b>
          Because your feelings matter. You matter.
        </p>
      </Section>

      <Section isSplit title="We're here for you in:">
        <Words items={concerns} />
      </Section>

      <Section
        tone="wall"
        isSplit
        title="Our Vision & Mission"
        text="To Decrease Suicide Cases Across India."
      >
        <p className="b-statement">
          Every life is precious. Our mission is to provide the right kind of support, to the right person, at
          the right time, and at the right place for individuals aged 18–35.
        </p>
        <Points
          items={[
            {
              title: 'Special Support',
              text: 'Free help for anyone facing harassment or stalking. One call away. We stand with you.',
            },
            {
              title: 'For Institutions',
              text: 'We partner with schools, colleges & organizations to build mentally strong, emotionally safe communities.',
            },
          ]}
        />
        <Actions
          items={[
            { label: 'Meet Our Team', href: '/team' },
            { label: 'Our Achievements', href: '/achievements' },
          ]}
        />
      </Section>

      <Closing title="You don't have to go through it alone.">
        <p>
          One message can be the first step to feeling better. Let's make this world a better place together.
        </p>
        <Actions
          isLight
          items={[
            { label: 'Book a Therapy Session', href: '/therapist' },
            { label: 'Talk to a Buddy', href: 'https://onelink.to/qcm5vg' },
          ]}
        />
      </Closing>

      <Section>
        <div className="b-columns">
          <div>
            <h3>Want to become a Volunteer, Intern, or Partner?</h3>
            <p>
              DM us with <To href="https://www.instagram.com/panhacare/">"JOIN"</To> on our socials.
            </p>
            <Links
              items={[
                { label: 'Instagram', href: 'https://www.instagram.com/panhacare/' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/company/panha/' },
                { label: 'X (Twitter)', href: 'https://twitter.com/panhacare' },
                { label: 'Quora', href: 'https://www.quora.com/profile/Panha-Writes' },
                { label: 'Medium', href: 'https://medium.com/@panhawrites' },
                { label: 'Find Panha on Google Maps', href: 'https://maps.app.goo.gl/a6armn3R1QegGba4A' },
              ]}
            />
          </div>
          <div>
            <h3>Download Panha App</h3>
            <Links
              items={[
                {
                  label: 'Get it on Google Play',
                  href: 'https://play.google.com/store/apps/details?id=com.panhacare.app',
                },
              ]}
            />
          </div>
          <div>
            <h3>For Psychologists & Buddies</h3>
            <Links
              items={[
                {
                  label: 'Get it on Google Play',
                  href: 'https://play.google.com/store/apps/details?id=com.panhabuddy.partner',
                },
                {
                  label: 'Download on the App Store',
                  href: 'https://apps.apple.com/in/app/panha-buddy-partner/id6785516634',
                },
                { label: 'Apply for Buddy', href: 'https://buddytraining.panhacare.com' },
              ]}
            />
          </div>
        </div>
        <p className="b-after">
          <To href="/about/facts">View Official Platform Fact Sheet →</To>
        </p>
      </Section>
      <Note>
        Buddies are psychology students trained and vetted in active, empathetic listening (peer support, not
        clinical diagnosis). Panha is not an emergency service — if in crisis, call Tele-MANAS 14416 or
        1-800-891-4416.
      </Note>
    </Page>
  )
}
