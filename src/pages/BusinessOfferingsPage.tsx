import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { Closing, Questions } from '@/professional/kit'
import { faqCategories } from '@/data/faqs'
import Choices from '@/directory/Choices'
import {
  Actions,
  Checks,
  Meters,
  Opening,
  Page,
  Points,
  Posters,
  Section,
  Steps,
  To,
  type Point,
} from '@/site/blocks'

const offerings: Point[] = [
  {
    title: 'Employee Assistance Program (EAP)',
    text: '24/7 access to a network of certified psychologists and counselors for immediate support.',
  },
  {
    title: '1-on-1 Confidential Therapy',
    text: 'Private and secure counseling sessions via chat, voice, or video to address stress and burnout.',
  },
  {
    title: 'Workshops & Webinars',
    text: 'Expert-led sessions focused on skill-building, resilience, and promoting a culture of well-being.',
  },
  {
    title: 'Organization Analytics',
    text: 'Data-driven insights and reporting for HR to understand organizational wellness trends (aggregated & anonymous).',
  },
  {
    title: 'Self-Help Tools',
    text: 'A library of resources, assessments, and learning modules for proactive self-care.',
  },
  {
    title: 'Specialized Interventions',
    text: 'Tailored programs for leadership training, crisis management, and specific organizational needs.',
  },
]

const flows = {
  employer: {
    label: 'For Employers',
    view: 'HR Dashboard View',
    title: 'For Employers & HR',
    text: 'A seamless process to integrate and monitor organizational wellness.',
    steps: [
      'Schedule a consultation to assess organizational needs.',
      'Customized program design (EAP, workshops, analytics).',
      'Effortless employee onboarding via secure company portals.',
      'Track aggregated wellness data through a dedicated HR dashboard.',
      'Ongoing support and quarterly review of ROI and engagement.',
    ],
  },
  employee: {
    label: 'For Employees',
    view: 'Employee App View',
    title: 'For Employees',
    text: 'Confidential, accessible, and empathetic support when they need it most.',
    steps: [
      'Anonymous sign-up using company credentials.',
      'Take initial self-assessments to identify focus areas.',
      'Match with the right certified expert in under 60 seconds.',
      'Engage in 1-on-1 counseling via chat, audio, or video.',
      'Access daily resources, habit trackers, and exclusive webinars.',
    ],
  },
}

const campusOfferings: Point[] = [
  {
    title: '24/7 Student Support',
    text: 'Round-the-clock access to certified counselors via chat, voice, or video for immediate emotional support.',
  },
  {
    title: 'Academic Stress Management',
    text: 'Specialized cognitive behavioral therapies tailored to combat exam anxiety and academic burnout.',
  },
  {
    title: 'On-Campus Workshops',
    text: 'Expert-led seminars focusing on resilience, peer support, and holistic student development.',
  },
  {
    title: 'Campus Analytics Dashboard',
    text: 'Anonymized, aggregate data insights for administrators to track and improve the overall campus wellness index.',
  },
  {
    title: 'Self-Help Digital Library',
    text: 'A rich repository of resources, guided meditations, and assessments accessible anywhere, anytime.',
  },
  {
    title: 'Faculty Sensitization',
    text: 'Training programs designed to help faculty and staff identify and support students in distress effectively.',
  },
]

const campusSteps: Point[] = [
  {
    title: 'Campus Needs Assessment',
    text: "We begin with a comprehensive analysis of your institution's specific mental health needs, surveying both student demographics and faculty readiness to create a customized wellness blueprint.",
  },
  {
    title: 'Seamless Integration & Onboarding',
    text: 'Our dedicated implementation team ensures a smooth rollout, integrating Panhacare resources into your existing campus portals and conducting introductory sessions for students and staff.',
  },
  {
    title: 'Continuous Engagement',
    text: "We don't just set it and forget it. We run monthly on-campus awareness campaigns, digital nudges, and targeted workshops to ensure high utilization and break the stigma around mental health.",
  },
  {
    title: 'Impact Measurement',
    text: 'Access a real-time dashboard to monitor anonymized engagement metrics, track the reduction in campus stress levels, and calculate the ROI on student retention and academic performance.',
  },
]

function HowItWorks() {
  const [audience, setAudience] = useState<keyof typeof flows>('employer')
  const flow = flows[audience]
  return (
    <Section
      id="how-it-works"
      isSplit
      title="How It Works"
      text="Designed for maximum impact and seamless adoption."
    >
      <Choices
        label="How It Works"
        options={Object.entries(flows).map(([value, { label }]) => ({ value, label }))}
        value={audience}
        onChange={(value) => setAudience(value as keyof typeof flows)}
      />
      <div className="b-flow">
        <h3>{flow.title}</h3>
        <p>{flow.text}</p>
        <Steps items={flow.steps.map((step) => ({ title: step, text: '' }))} />
        <p className="b-label">{flow.view}</p>
      </div>
    </Section>
  )
}

function ForEmployers() {
  return (
    <>
      <Opening art="office" title="Empower Your Workforce with Comprehensive Wellness">
        <p className="b-lead">
          Boost productivity, reduce burnout, and foster a culture of well-being with Panhacare's tailored B2B
          emotional wellness programs.
        </p>
        <Actions
          items={[
            { label: 'Book a Demo', href: '#book-demo' },
            { label: 'Learn More', href: '#how-it-works' },
          ]}
        />
      </Opening>
      <Section>
        <Meters
          title="Workplace ROI"
          text="Up to 4x return on wellness investment"
          items={[
            { label: 'Employee Engagement', value: '85%', percent: 85 },
            { label: 'Reduced Absenteeism', value: '40%', percent: 40 },
            { label: 'Stress Reduction', value: '65%', percent: 65 },
          ]}
        />
      </Section>
      <Section
        tone="wall"
        title="Comprehensive Solutions for Your Organization"
        text="We provide a holistic approach to employee mental health, combining technology with human empathy."
      >
        <Points items={offerings} />
      </Section>
      <HowItWorks />
    </>
  )
}

function ForCampuses() {
  return (
    <>
      <Opening
        art="campus"
        badge="B2B Campus & Institute Solutions"
        title="Empower Student Success with Holistic Well-being"
      >
        <p className="b-lead">
          Build resilient campuses, improve academic outcomes, and provide comprehensive mental health support
          for your students and faculty with Panhacare.
        </p>
        <Actions
          items={[
            { label: 'Partner With Us', href: '#book-demo' },
            { label: 'Explore Offerings', href: '#campus-offerings' },
          ]}
        />
      </Opening>
      <Section>
        <Meters
          title="Campus Impact"
          text="Elevating Institutional Excellence"
          items={[
            { label: 'Student Retention', value: '92%', percent: 92 },
            { label: 'Academic Performance', value: '35%', percent: 35 },
            { label: 'Counseling Accessibility', value: '100%', percent: 100 },
          ]}
        />
      </Section>
      <Section
        id="campus-offerings"
        tone="wall"
        title="Comprehensive Solutions for Educational Institutions"
        label="Holistic Campus Ecosystem"
        text="We bridge the gap between academic pressure and emotional resilience, providing a 360° approach to student and faculty mental well-being."
      >
        <Points items={campusOfferings} />
      </Section>
      <Section
        title="A Partnership Built for Long-Term Impact"
        text="Deploying a campus-wide wellness program can be daunting. We've streamlined the process into four actionable phases, ensuring rapid adoption and measurable results from day one."
      >
        <Checks
          items={[
            'Tailored to your student demographic',
            'HIPAA & FERPA compliant data handling',
            'Dedicated Campus Success Manager',
          ]}
        />
        <Steps items={campusSteps} />
      </Section>
    </>
  )
}

/** `/business-offerings`, and with `?mode=college` the version for campuses. */
export default function BusinessOfferingsPage() {
  const mode = useSearchParams()[0].get('mode')
  const isForCampuses = mode === 'college' || mode === 'campuses'
  return (
    <Page current="For Partners">
      {isForCampuses ? <ForCampuses /> : <ForEmployers />}
      <Section title="Trusted by Thousands" text="See Panha in Action">
        <Posters isQuoted cta="Watch story →" />
      </Section>
      <Questions
        copy={{ title: 'Frequently Asked Questions', items: faqCategories[0].questions.slice(0, 4) }}
      />
      <p className="b-wrap b-after">
        <To href="/faq">Visit Help Center</To>
      </p>
      {isForCampuses ? (
        <Closing id="book-demo" title="Ready to transform your Campus Wellness?">
          <p>
            Join forward-thinking institutions that trust Panhacare to support their students, faculty, and
            administrative staff. Let's build a resilient campus together.
          </p>
          <Actions
            isLight
            items={[
              {
                label: 'Contact Partnerships',
                href: 'mailto:partnerships@panhacare.com?subject=Inquiry: Panhacare Campus Solution',
              },
              { label: 'Schedule a Consultation', href: '/contact-us' },
            ]}
          />
        </Closing>
      ) : (
        <Closing id="book-demo" title="Ready to Transform Your Workplace?">
          <p>
            Join forward-thinking companies that prioritize employee mental health. Schedule a demo today to
            see how Panhacare can integrate seamlessly into your organization.
          </p>
          <Actions
            isLight
            items={[
              {
                label: 'Book a Demo',
                href: 'mailto:contact@panhacare.com?subject=Workplace%20Demo%20Request',
              },
            ]}
          />
          <p>No commitment required. We'll tailor a plan that fits your exact needs.</p>
        </Closing>
      )}
    </Page>
  )
}
