import { motion } from 'framer-motion'
import {
  Bell,
  BookOpen,
  Brain,
  ClipboardList,
  FileCheck,
  QrCode,
  ShieldCheck,
  Users,
  Heart,
} from 'lucide-react'
import { DemoRequestForm } from '@/components/organizations/DemoRequestForm'
import { FeatureGrid } from '@/components/organizations/FeatureGrid'
import { OrgFaq } from '@/components/organizations/OrgFaq'
import { OrgHero } from '@/components/organizations/OrgHero'
import { OrgTestimonials } from '@/components/organizations/OrgTestimonials'
import { PricingTiers } from '@/components/organizations/PricingTiers'
import { StatsCounter } from '@/components/organizations/StatsCounter'
import { StickyDemoCta } from '@/components/organizations/StickyDemoCta'
import { TrustPledge } from '@/components/organizations/TrustPledge'

const features = [
  {
    title: 'Counsellor Access System',
    description:
      'Licensed psychologists available for student sessions within 24 hours. Panha provides the infrastructure — you provide the environment.',
    icon: Heart,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
  },
  {
    title: 'Government Compliance Documentation',
    description:
      'Inspection-ready reports, certificates, and documentation that demonstrate your compliance with NCPCR and state education department mental health mandates.',
    icon: FileCheck,
    colorClass: 'text-green-600',
    bgClass: 'bg-green-100',
  },
  {
    title: 'Anonymous Student Helpline',
    description:
      'Students reach out anonymously — no fear of being identified. Proven to drive 5x higher utilization than traditional complaint boxes or open-door policies.',
    icon: ShieldCheck,
    colorClass: 'text-purple-600',
    bgClass: 'bg-purple-100',
  },
  {
    title: 'QR Code Posters & Awareness',
    description:
      'Printed and digital QR codes for classrooms, canteens, hostels, and washrooms. Students scan to access support in seconds — no app download needed.',
    icon: QrCode,
    colorClass: 'text-orange-600',
    bgClass: 'bg-orange-100',
  },
  {
    title: 'Faculty & Staff Training',
    description:
      'Online training modules for faculty to recognize early mental health warning signs, hold supportive conversations, and escalate appropriately.',
    icon: BookOpen,
    colorClass: 'text-teal-600',
    bgClass: 'bg-teal-100',
  },
  {
    title: 'Suicide Prevention Protocol',
    description:
      'A clinical-grade, immediate-response protocol when a student signals suicidal ideation. Aligns with IASP and WHO guidelines for educational institutions.',
    icon: Bell,
    colorClass: 'text-rose-600',
    bgClass: 'bg-rose-100',
  },
  {
    title: 'AI Companion — Saya',
    description:
      '24×7 AI emotional support for students during night hours, exam weeks, and weekends when counsellors are unavailable.',
    icon: Brain,
    colorClass: 'text-indigo-600',
    bgClass: 'bg-indigo-100',
  },
  {
    title: 'Parent Support & Communication',
    description:
      'Anonymous parent helpline for concerned families. Parents can flag concerns without directly confronting students — triggering a professional check-in.',
    icon: Users,
    colorClass: 'text-chart-2',
    bgClass: 'bg-chart-2/10',
  },
  {
    title: 'Admin Dashboard & Reports',
    description:
      'Director-level dashboard showing usage, intervention stats, and risk trends. Export PDF reports for inspection, NCPCR submissions, or board reviews.',
    icon: ClipboardList,
    colorClass: 'text-[#F6CE38]',
    bgClass: 'bg-yellow-100',
  },
]
const examConcerns = [
  {
    requirement: 'Licensed Counsellor Availability',
    panha: '✅ RCI licensed psychologists on-demand',
    traditional: '❌ Requires costly in-house hire',
  },
  {
    requirement: 'Anonymous Student Helpline',
    panha: '✅ Built into platform',
    traditional: '❌ Manual, non-anonymous processes',
  },
  {
    requirement: 'Faculty Training on Mental Health',
    panha: '✅ Online modules + certificates',
    traditional: '❌ Expensive offline workshops',
  },
  {
    requirement: 'Suicide Prevention Protocol',
    panha: '✅ Clinical-grade, immediate response',
    traditional: '❌ Often missing or informal',
  },
  {
    requirement: 'Inspection-Ready Documentation',
    panha: '✅ PDF reports on demand',
    traditional: '❌ Manual record-keeping',
  },
  {
    requirement: 'Parent Communication System',
    panha: '✅ Anonymous parent helpline',
    traditional: '❌ No structured mechanism',
  },
]
const pricingTiers = [
  {
    name: 'Basic Compliance',
    price: '₹999',
    priceNote: 'per month',
    description: 'Minimum viable compliance setup for small institutes.',
    features: [
      'Up to 200 students',
      'Anonymous helpline',
      'QR Code posters (digital)',
      'Compliance certificate',
      'Monthly report PDF',
      'Emergency escalation',
    ],
    cta: 'Get Compliant',
  },
  {
    name: 'Standard',
    price: '₹2,499',
    priceNote: 'per month',
    description: 'Full compliance + active student wellness support.',
    features: [
      'Up to 800 students',
      'All Basic features',
      'Counsellor sessions (10/month)',
      'AI Companion 24×7',
      'Faculty training modules',
      'Parent helpline',
      'Quarterly inspection report',
    ],
    cta: 'Book Demo',
    highlighted: true,
  },
  {
    name: 'Premium Institute',
    price: '₹4,999',
    priceNote: 'per month',
    description: 'For large coaching institutes with hostels and multiple batches.',
    features: [
      'Up to 3,000 students',
      'All Standard features',
      'Unlimited counsellor sessions',
      'On-site awareness workshop',
      'Parent app access',
      'Weekly risk dashboard',
      'Dedicated account manager',
      'Custom MoU & certificates',
    ],
    cta: 'Book Demo',
  },
  {
    name: 'Chain / Multi-Centre',
    price: 'Custom',
    description: 'For coaching chains with multiple centres across cities.',
    features: [
      'Unlimited students',
      'All Premium features',
      'Multi-location dashboard',
      'City-wise analytics',
      'On-site visits',
      'White-label option',
      'Priority support line',
    ],
    cta: 'Talk to Sales',
  },
]
const faqs = [
  {
    question: 'Is mental health support mandatory for coaching institutes in India?',
    answer:
      'Yes. Following the NCPCR guidelines and various state government orders (especially post high-profile student suicide cases), coaching institutes — particularly those in Kota, Delhi, and other education hubs — are required to have a formal mental health support system, anonymous helpline, trained counsellors, and documented crisis protocols. Non-compliance can result in inspection failure or closure notices.',
  },
  {
    question: 'What documentation does Panha provide for government inspections?',
    answer:
      "Panha provides: (1) Compliance Certificate with your institute's name and partnership date, (2) Monthly usage reports showing counsellor access and student engagement, (3) Crisis protocol documentation, (4) Faculty training completion certificates, (5) Copies of the anonymized student interaction logs as required. All documents are inspection-ready and can be exported as PDFs from your admin dashboard.",
  },
  {
    question: 'We are in Kota. Can Panha specifically help with the student pressure issues there?',
    answer:
      'Absolutely. Panha has specific expertise in high-pressure coaching environments. Our crisis protocol, AI companion for late-night anxiety, and peer buddy system are specifically designed for the Kota-type environment where students are far from home and under extreme academic pressure.',
  },
  {
    question: 'How quickly can we get compliant?',
    answer:
      'Most institutes are fully compliant within 7 days of signing. We deploy your QR codes, set up the admin dashboard, train your faculty liaison, and provide all documentation within one week.',
  },
  {
    question: 'Do parents know their child is using Panha?',
    answer:
      "Panha is anonymous — students don't need to share their identity to access support. Parents can separately access the parent helpline to flag concerns. We do not share student usage data with parents, maintaining the trust required for students to open up.",
  },
]
const testimonials = [
  {
    quote:
      'Our institute had two government inspections after implementing Panha. Both times, the inspectors were impressed with our documentation and protocol. We passed without any issues.',
    name: 'Vikram Joshi',
    designation: 'Director',
    org: 'Lakshya IIT-JEE Academy, Kota',
    rating: 5,
  },
  {
    quote:
      "When a student at our centre was showing signs of severe depression during final mock tests, Panha's crisis protocol kicked in within 15 minutes. It potentially saved a life.",
    name: 'Meena Agarwal',
    designation: 'Academic Head',
    org: 'Bright Future Coaching, Delhi',
    rating: 5,
  },
  {
    quote:
      "The QR code posters alone increased student support-seeking 8x. Kids wouldn't go to a counsellor's office. But they'd scan a poster at 2 AM when they were breaking down.",
    name: 'Rohit Sinha',
    designation: 'Founder',
    org: 'Apex Learners Institute, Patna',
    rating: 5,
  },
]
export default function CoachingPage() {
  return (
    <>
      <OrgHero
        badge="India's #1 Mental Wellness Platform for Coaching Institutes"
        headline="Built to Help Coaching Institutes Meet Student Mental Wellness Requirements."
        highlightWord="Mental Wellness Requirements."
        subheadline="Stay compliant with government mandates. Prevent student burnout. Pass inspections. Save lives — with a system designed specifically for India's coaching ecosystem."
        primaryCta={{
          label: 'Get Compliant — Book Demo',
          href: '#book-demo',
        }}
        secondaryCta={{
          label: 'Download Compliance Checklist',
          href: '#book-demo',
        }}
        stats={[
          {
            value: '300+',
            label: 'Coaching institutes',
          },
          {
            value: '7 days',
            label: 'To full compliance',
          },
          {
            value: 'NCPCR',
            label: 'Guidelines aligned',
          },
        ]}
        dashboardTitle="Institute Compliance Dashboard"
        dashboardSubtitle="Inspection-ready at any time"
        dashboardMetrics={[
          {
            label: 'Compliance Score',
            value: '100%',
            color: 'bg-green-500',
            percent: 100,
          },
          {
            label: 'Student Utilization',
            value: '69%',
            color: 'bg-primary',
            percent: 69,
          },
          {
            label: 'Crisis Response Rate',
            value: '98%',
            color: 'bg-[#F6CE38]',
            percent: 98,
          },
        ]}
      />
      <section className="w-full bg-rose-600 py-10 text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="mb-2 text-3xl">⚠️</div>
          <h2 className="text-2xl font-bold md:text-3xl">
            Government Mandate: Coaching Institutes MUST Have a Mental Health System
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-base text-white/85">
            NCPCR guidelines and state government orders now require all registered coaching institutes to
            have an anonymous student helpline, licensed counsellor access, faculty training, and a documented
            suicide prevention protocol.{' '}
            <strong className="text-white">Non-compliance = inspection failure.</strong>
          </p>
          <div className="mt-5">
            <motion.a
              href="#book-demo"
              whileHover={{
                scale: 1.05,
              }}
              className="inline-block rounded-full bg-white px-8 py-3 font-bold text-rose-600 shadow-lg transition-all hover:bg-rose-50"
            >
              Get Compliant in 7 Days →
            </motion.a>
          </div>
        </div>
      </section>
      <section className="w-full bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              What the Government Requires vs. What Panha Delivers
            </h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="px-6 py-4 text-left font-semibold">Compliance Requirement</th>
                  <th className="px-6 py-4 text-left font-semibold text-primary">With Panha</th>
                  <th className="px-6 py-4 text-left font-semibold text-muted-foreground">Without Panha</th>
                </tr>
              </thead>
              <tbody>
                {examConcerns.map((item, index) => (
                  <tr
                    key={index}
                    className={`border-t border-border ${index % 2 == 0 ? 'bg-card' : 'bg-muted/30'}`}
                  >
                    <td className="px-6 py-4 font-medium">{item.requirement}</td>
                    <td className="px-6 py-4 text-green-700">{item.panha}</td>
                    <td className="px-6 py-4 text-muted-foreground">{item.traditional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <StatsCounter
        stats={[
          {
            value: '300',
            suffix: '+',
            label: 'Coaching Institutes',
          },
          {
            value: '2,00,000',
            suffix: '+',
            label: 'Students Supported',
          },
          {
            value: '7',
            suffix: ' days',
            label: 'To Full Compliance',
          },
          {
            value: '98',
            suffix: '%',
            label: 'Crisis Response Rate',
          },
        ]}
      />
      <FeatureGrid
        sectionTitle="Everything Your Institute Needs"
        sectionSubtitle="Compliance. Care. Crisis Prevention. All in one platform."
        features={features}
        columns={3}
      />
      <OrgTestimonials sectionTitle="What Institute Directors Say" testimonials={testimonials} />
      <TrustPledge />
      <PricingTiers
        sectionTitle="Coaching Institute Plans"
        sectionSubtitle="Built for institute economics. Start compliant. Scale with your growth."
        tiers={pricingTiers}
      />
      <OrgFaq sectionTitle="Coaching Institute FAQs" faqs={faqs} />
      <DemoRequestForm orgTypeDefault="Coaching Institute" ctaLabel="Get Compliant — Book Demo →" />
      <StickyDemoCta />
    </>
  )
}
