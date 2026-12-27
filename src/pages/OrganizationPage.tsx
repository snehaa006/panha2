import { useParams } from 'react-router'
import { Questions } from '@/professional/kit'
import { organizationPages, organizationsOverview, type OrganizationCopy } from '@/data/organizations'
import NotFoundPage from '@/pages/NotFoundPage'
import {
  Actions,
  Cards,
  Checks,
  Figures,
  Meters,
  Opening,
  Page,
  Points,
  Prices,
  Quotes,
  Section,
  Steps,
  Table,
  Words,
} from '@/site/blocks'
import { DemoForm } from '@/site/forms'

const promises = ['100% Anonymous', 'End-to-End Encrypted', 'DPIIT Recognised']

const activity = [
  { value: '1,247', label: 'Active Users' },
  { value: '382', label: 'Sessions' },
  { value: '4.9★', label: 'Satisfaction' },
]

const trust = [
  { title: '100% Anonymous', text: 'No identity revealed. Ever.' },
  { title: 'End-to-End Encrypted', text: 'Military-grade data security' },
  { title: 'Verified Experts', text: 'RCI licensed professionals' },
  { title: '24×7 Support', text: 'Always available, always safe' },
  { title: 'DPIIT Recognised', text: 'Government-backed startup' },
  { title: 'Zero Data Sharing', text: 'HR sees only aggregated trends' },
]

const recognitions = ['DPIIT', 'MSME', 'nasscom', 'IIM Ranchi VLP', 'DTU Incubated']

const contactUs =
  'https://wa.me/918368738118?text=Hi%20Panha%2C%20I%20am%20interested%20in%20partnering%20with%20you%20for%20our%20organization.'

/** The questions in the form search engines read. */
const getFaqSchema = (items: { q: string; a: string }[]) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  })

function Organization({ copy, name }: { copy: OrganizationCopy; name?: string }) {
  const { segments, reasons, mandate, compare, problem, features, steps, agreement, models } = copy
  return (
    <Page current="For Partners">
      <Opening
        art={copy.art}
        badge={copy.badge}
        crumbs={name ? [{ label: 'For Partners', href: '/for-organizations' }, name] : undefined}
        title={copy.title}
      >
        <p className="b-lead">{copy.lead}</p>
        <Actions items={[copy.primary, copy.secondary]} />
        <Checks items={promises} />
      </Opening>

      <Section>
        <Figures items={copy.stats} />
      </Section>

      {mandate && (
        <Section tone="night" title={mandate.title} text={mandate.text}>
          <p className="b-warning">{mandate.warning}</p>
          <Actions isLight items={[{ label: mandate.cta, href: '#book-demo' }]} />
        </Section>
      )}
      {segments && (
        <Section id="solutions" title={segments.title} text={segments.text}>
          <Cards items={segments.items} cta={segments.cta} />
        </Section>
      )}
      {compare && (
        <Section title={compare.title}>
          <Table label={compare.title} columns={compare.columns} rows={compare.rows} hasMarks />
        </Section>
      )}
      {problem && (
        <Section tone="night">
          <Figures items={problem.items} />
          {problem.text && (
            <p className="b-promise">
              {problem.text}
              <b>{problem.closing}</b>
            </p>
          )}
        </Section>
      )}
      {models && (
        <Section title={models.title}>
          <Points items={models.items} />
        </Section>
      )}

      <Section>
        <Meters
          title={copy.dashboard.title}
          text={copy.dashboard.text}
          status="Live"
          items={copy.dashboard.metrics}
          figures={activity}
          note="24×7 Support Active"
        />
      </Section>

      {reasons && (
        <Section tone="wall" title={reasons.title}>
          <Points items={reasons.items} />
        </Section>
      )}
      {features && (
        <Section id="how-it-works" tone="wall" title={features.title} text={features.text}>
          <Points items={features.items} />
        </Section>
      )}
      {copy.figures && (
        <Section>
          <Figures items={copy.figures} />
        </Section>
      )}
      {steps && (
        <Section title={steps.title} text={steps.text}>
          <Steps items={steps.items} />
        </Section>
      )}
      {agreement && (
        <Section isSplit title={agreement.title} text={agreement.text}>
          <Actions
            items={[
              { label: agreement.primary, href: '#book-demo' },
              { label: agreement.secondary, href: '#book-demo' },
            ]}
          />
        </Section>
      )}
      {copy.testimonials && (
        <Section title={copy.testimonials.title}>
          <Quotes items={copy.testimonials.items} />
        </Section>
      )}

      <Section
        isSplit
        title="Built on Trust & Safety"
        text="Every Panha interaction is designed to protect employees first."
      >
        <Points items={trust} />
      </Section>
      <Section isSplit text="Recognised by">
        <Words items={recognitions} />
      </Section>

      {copy.pricing && (
        <Section title={copy.pricing.title} text={copy.pricing.text}>
          <Prices tiers={copy.pricing.tiers} />
          <p className="b-after">
            All plans include a <strong>14-day free pilot</strong>. No credit card required.{' '}
            <a href="#book-demo">Talk to sales for custom pricing.</a>
          </p>
        </Section>
      )}
      {copy.faq && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: getFaqSchema(copy.faq.items) }}
          />
          <Questions copy={copy.faq} />
        </>
      )}
      <DemoForm type={copy.form.type} cta={copy.form.cta} />
      <Section isSplit text="Ready to get started?">
        <Actions
          items={[
            { label: 'Book Free Demo', href: '#book-demo' },
            { label: 'WhatsApp', href: contactUs },
          ]}
        />
      </Section>
    </Page>
  )
}

/** `/for-organizations` and `/for-organizations/:segment` */
export default function OrganizationPage() {
  const { segment } = useParams()
  if (!segment) return <Organization copy={organizationsOverview} />
  const copy = organizationPages[segment]
  const name = organizationsOverview.segments?.items.find((item) => item.href.endsWith(`/${segment}`))?.title
  return copy ? <Organization key={segment} copy={copy} name={name} /> : <NotFoundPage />
}
