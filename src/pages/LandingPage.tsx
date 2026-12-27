import { Closing, Questions } from '@/professional/kit'
import type { LandingPageData } from '@/lib/types'
import type { ArtName } from '@/site/art'
import {
  Actions,
  Cards,
  Checks,
  Figures,
  Links,
  Note,
  Opening,
  Page,
  Points,
  Section,
  Steps,
  Table,
  To,
  Words,
} from '@/site/blocks'

const talkUrl = 'https://onelink.to/qcm5vg'
const crisis =
  'Panha provides peer support and professional counselling, not emergency crisis care. In crisis, call Tele-MANAS 14416.'

/** Pages about a city share one picture; topics have their own. */
const arts: Record<string, ArtName> = {
  'online-counselling-india': 'video',
  'emotional-support': 'bench',
  'talk-to-someone': 'call',
  'student-counselling': 'campus',
  'peer-support-vs-therapy': 'kites',
  'anxiety-support': 'umbrella',
  'stress-support': 'tea',
  'loneliness-support': 'anonymous',
  'breakup-support': 'door',
  'exam-stress-support': 'desk',
  'overthinking-help': 'room',
}

const platformStats = [
  { value: '18K+', label: 'Community members' },
  { value: '45+', label: 'Trained Buddies' },
  { value: '100%', label: 'Private & confidential' },
  { value: '4.5 ★', label: 'App rating' },
]

const steps = [
  {
    title: 'Choose peer support or counselling',
    text: 'Pick a trained peer listener (Buddy) for immediate anonymous venting, or select a qualified psychologist for structured online counselling.',
  },
  {
    title: 'Connect privately in minutes',
    text: 'Start a confidential chat or audio call on the Panha app in under a minute for peer support, or book a 1-on-1 chat, audio, or video slot.',
  },
  {
    title: 'Move forward at your pace',
    text: 'Stay anonymous with zero judgment, switch listeners anytime for a better fit, or continue ongoing sessions with your chosen professional.',
  },
]

const paths = [
  {
    title: 'Peer Support (Buddies)',
    label: 'Instant Relief',
    text: 'Empathetic listening from psychology students trained in active support—best when you want to vent anonymously right now.',
  },
  {
    title: 'Counselling (Psychologists)',
    label: 'Clinical Care',
    text: 'Structured therapeutic sessions with qualified psychologists and RCI-registered clinicians for deeper healing and treatment.',
  },
]

const comparison = [
  [
    'Who you talk to',
    'Psychology students trained in empathetic, active listening',
    'Qualified psychologists and RCI-registered clinical professionals',
  ],
  [
    'Best suited for',
    'Everyday stress, loneliness, venting, breakups, late-night overthinking',
    'Persistent anxiety, depression, trauma, burnout, structured therapy',
  ],
  [
    'Wait time & format',
    'Connects in under a minute via chat or audio call',
    'Scheduled 1-on-1 chat, audio, or video appointments',
  ],
  [
    'Scope of care',
    'Non-clinical emotional peer support (not diagnosis or therapy)',
    'Evidence-based psychological assessment and clinical counselling',
  ],
  [
    'Privacy',
    '100% anonymous; your phone number is never shared',
    'Strictly confidential professional consultations',
  ],
]

const recognitions = ['DPIIT Recognized', 'MSME Registered', 'DTU Incubated', 'IIM Ranchi (VLP)']

/** A support topic (`/anxiety-support`) or a city (`/counselling-in/pune`). */
export default function LandingPage({ page }: { page: LandingPageData }) {
  return (
    <Page>
      <Opening
        art={arts[page.slug] ?? 'city'}
        crumbs={[{ label: 'Home', href: '/' }, page.breadcrumb]}
        badge="Listeners Online Now • 100% Confidential"
        title={page.title}
      >
        <div className="b-overview" data-aeo-answer="true">
          <b>Quick Overview</b>
          <p>{page.overview}</p>
        </div>
        <Actions
          items={[
            { label: 'Talk to a Buddy Now', href: talkUrl },
            { label: 'Book Counselling Session', href: '/therapist' },
          ]}
        />
      </Opening>
      <Note>{crisis}</Note>

      <Section title="Care Built Around You" text="Two Safe Ways to Start" label="Verified Platform">
        <Cards
          items={[
            {
              art: 'chat',
              badge: '< 1 Min',
              title: 'Peer Support (Buddies)',
              text: 'Talk anonymously via chat or call with trained psychology listeners. First 10 mins free on the app.',
              href: '/buddies',
            },
            {
              art: 'room',
              badge: '1-on-1',
              title: 'Qualified Counselling',
              text: 'Book scheduled audio, video, or chat sessions with vetted psychologists across India.',
              href: '/therapist',
            },
          ]}
        />
        <Figures items={platformStats} />
      </Section>

      <Section
        tone="wall"
        title="How Panha Works in 3 Steps"
        label="Simple & Judgment-Free"
        text="Get immediate emotional relief or book clinical therapy—without complicated forms or waiting rooms."
      >
        <Steps items={steps} />
      </Section>

      <div className="b-wrap b-prose b-chapters">
        {page.articles.map((article) => (
          <article key={article.heading}>
            <h2>{article.heading}</h2>
            <div>
              {article.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {article.bullets.length > 0 && <Checks items={article.bullets} />}
            </div>
          </article>
        ))}
      </div>

      <Section
        title="Peer Support vs Counselling on Panha"
        label="Complete Transparency"
        text="Panha clearly separates trained peer listeners from qualified mental health professionals so you always know what kind of support fits your moment."
      >
        <Points items={paths} />
        <Table
          label="Peer Support vs Counselling on Panha"
          columns={['Feature', 'Peer Support (Buddies)', 'Counselling (Professionals)']}
          rows={comparison}
        />
      </Section>

      <Section
        tone="wall"
        isSplit
        title="Who This Support Helps"
        label="Built for Real Life"
        text={<To href="/buddies">Meet Verified Buddies</To>}
      >
        <Checks items={page.audience} />
      </Section>

      <Section
        isSplit
        title="Complimentary 10-Minute Buddy Trial"
        label="Start Risk-Free"
        text="New users on the Panha mobile app can try a free 10-minute chat or audio session with a peer Buddy first, or browse transparent psychologist appointment options online before booking."
      >
        <blockquote className="b-statement">
          “It's a genuinely healthy and supportive space and that itself makes a big difference!”
          <cite>— Panha Community Member</cite>
        </blockquote>
        <Actions
          items={[
            { label: 'Browse Buddies', href: '/buddies' },
            { label: 'View Counsellors', href: '/therapist' },
          ]}
        />
        <p className="b-aside">Trusted Across India</p>
        <Words items={recognitions} />
      </Section>

      <Questions
        copy={{
          title: 'Frequently Asked Questions',
          text: 'Questions & Answers',
          items: page.faqs.map((faq) => ({ q: faq.question, a: faq.answer })),
        }}
      />

      <Section title="Related Support Pages" text={<To href="/about/facts">Platform Facts →</To>}>
        <Cards
          items={page.related.map((item) => ({
            title: item.title,
            text: item.description,
            href: item.href,
          }))}
        />
      </Section>

      <Closing title="Ready to talk it out today?">
        <p>Private • Judgment-Free • Always Here</p>
        <Actions
          isLight
          items={[
            { label: 'Talk to a Buddy Now', href: talkUrl },
            { label: 'Book Counselling', href: '/therapist' },
          ]}
        />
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
        <p className="b-fine">{crisis}</p>
      </Closing>
      <Note>Content reviewed by Panha Mental Wellness Editorial Team • Last updated 2026-11-25</Note>
    </Page>
  )
}
