import { Cards, Figures, Links, Note, Opening, Page, Section, Table } from '@/site/blocks'

const quickFacts = [
  { value: '18K+', label: 'Community Members' },
  { value: '45+', label: 'Trained Buddies' },
  { value: '< 1 Min', label: 'Buddy Wait Time' },
  { value: '4.5 ★', label: 'App Rating' },
]

const companyFacts = [
  { label: 'Brand Name', value: 'Panha (Panhacare)' },
  { label: 'Legal Entity', value: 'PANHACARE EMOTIONAL PRIVATE LIMITED' },
  { label: 'Headquarters', value: 'New Delhi, India (New Delhi, India)' },
  { label: 'Service Coverage', value: 'Pan-India (Online chat, audio, and video support)' },
  {
    label: 'Summary',
    value:
      'Panha is an Indian peer-support app that connects you to a trained listener in under a minute, with booked counselling sessions with qualified professionals.',
  },
  {
    label: 'Core Services',
    value:
      '1) Peer Support (Buddies — psychology students trained in active listening) via anonymous audio & chat. 2) Online Counselling (qualified psychologists & RCI-registered clinical psychologists).',
  },
  { label: 'Peer Support Wait Time', value: 'Under 1 minute on the Panha mobile app' },
  { label: 'Platform Reach', value: '18K+ community members, 45+ trained Buddies, and 4.5 app rating' },
  {
    label: 'Recognitions & Incubation',
    value: 'DPIIT Recognized, MSME Registered, IIM Ranchi (VLP), DTU Incubated',
  },
  { label: 'Contact & Support', value: 'support@panhacare.com | +91 93553 43709' },
]

const pressCoverage = [
  {
    href: 'https://youtu.be/zSuFZhxdnGI?si=YYMkZyDhV3sSgE27',
    title: 'News18 Delhi NCR',
    text: 'Showcased as a student mental health startup at DTU',
  },
  {
    href: 'https://www.etvbharat.com/hi/state/service-first-innovation-program-at-dtu-ashish-sood-addressed-students-and-gave-many-important-advices-dls26091906070',
    title: 'ETV Bharat',
    text: 'Featured for non-judgmental listening & student support at DTU',
  },
  {
    href: 'https://www.youtube.com/watch?v=PPannmUEcsg',
    title: 'Delhi Report',
    text: 'Spotlight on Panha’s 24/7 anonymous safe space for students',
  },
]

export default function FactsPage() {
  return (
    <Page current="About Us">
      <Opening
        art="books"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, 'Facts']}
        badge="Verified Platform Reference"
        title="Panha Official Fact Sheet"
      >
        <p className="b-lead">
          Panha is an Indian peer-support app that connects you to a trained listener in under a minute, with
          booked counselling sessions with qualified professionals.
        </p>
      </Opening>
      <Section>
        <Figures items={quickFacts} />
      </Section>
      <Section title="Company & Clinical Standards" text="Official Info">
        <Table
          label="Company & Clinical Standards"
          rows={companyFacts.map((fact) => [fact.label, fact.value])}
        />
      </Section>
      <Section>
        <div className="b-columns">
          <div>
            <h3>Official Mobile Apps</h3>
            <p>
              Available nationwide on Android and iOS for anonymous peer support and booked online
              counselling.
            </p>
            <Links
              items={[
                {
                  label: 'Google Play Store',
                  href: 'https://play.google.com/store/apps/details?id=com.panhacare.app',
                },
                {
                  label: 'Apple App Store',
                  href: 'https://apps.apple.com/in/app/panha-youre-not-alone/id6788672541',
                },
              ]}
            />
          </div>
          <div>
            <h3>Direct Verification</h3>
            <Links
              items={[
                { label: 'support@panhacare.com', href: 'mailto:support@panhacare.com' },
                { label: '+91 93553 43709', href: 'tel:+919355343709' },
              ]}
            />
            <p>New Delhi, India (New Delhi, India)</p>
          </div>
        </div>
      </Section>
      <Section title="Press & Media Coverage">
        <Cards items={pressCoverage} cta="View coverage" />
      </Section>
      <Note>
        Panha offers peer support (Buddies) and online professional counselling with qualified psychologists,
        and is not an emergency crisis service. If you are in crisis, call Tele-MANAS 14416 or 1-800-891-4416.
      </Note>
    </Page>
  )
}
