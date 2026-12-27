import { motion } from 'framer-motion'
import { Award, Check, Globe, Heart, UserPlus, Users, Zap } from 'lucide-react'
import { DemoRequestForm } from '@/components/organizations/DemoRequestForm'
import { OrgFaq } from '@/components/organizations/OrgFaq'
import { OrgHero } from '@/components/organizations/OrgHero'
import { StickyDemoCta } from '@/components/organizations/StickyDemoCta'
import { TrustPledge } from '@/components/organizations/TrustPledge'

const partnershipTypes = [
  {
    icon: Users,
    title: 'Referral Partner',
    description:
      'Refer organizations to Panha and earn a generous commission for every successful partnership. No upfront investment required.',
    benefits: [
      'Up to 20% commission per referral',
      'Dedicated partner dashboard',
      'Co-branded marketing support',
      'Quarterly payouts',
    ],
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: Zap,
    title: 'Technology Integration Partner',
    description:
      "Integrate Panha's wellness infrastructure into your HRMS, LMS, or employee app via our partner API.",
    benefits: [
      'Full API access',
      'White-label option available',
      'Co-development support',
      'Revenue sharing model',
    ],
    color: 'text-purple-600',
    bg: 'bg-purple-100',
  },
  {
    icon: Heart,
    title: 'Clinical Partner',
    description:
      "Licensed psychologists, counsellors, and psychiatrists — join Panha's professional network and serve thousands of users.",
    benefits: [
      'Flexible schedule',
      'Guaranteed sessions',
      'Platform-provided clients',
      'Professional liability coverage',
    ],
    color: 'text-rose-600',
    bg: 'bg-rose-100',
  },
  {
    icon: Globe,
    title: 'CSR / Impact Partner',
    description:
      'Corporate CSR teams and foundations — fund mental wellness programs for communities, schools, and NGOs through Panha.',
    benefits: [
      '80G tax benefits available',
      'Impact reports for CSR disclosure',
      'Branded program delivery',
      'Measurable community outcomes',
    ],
    color: 'text-green-600',
    bg: 'bg-green-100',
  },
  {
    icon: Award,
    title: 'Institutional MoU Partner',
    description:
      'Sign a formal MoU with Panha for long-term strategic collaboration — co-branding, joint programs, and shared impact.',
    benefits: [
      'Formal MoU agreement',
      'Co-branded initiatives',
      'Joint press & media',
      'Strategic advisory access',
    ],
    color: 'text-teal-600',
    bg: 'bg-teal-100',
  },
  {
    icon: UserPlus,
    title: 'Buddy & Peer Support Partner',
    description:
      'We provide highly-trained emotional support buddies and peers to other mental health and emotional support companies to scale their care networks.',
    benefits: [
      'Pre-trained emotional support peers',
      'Seamless platform integration',
      'Scalable support on-demand',
      'Quality-assured interactions',
    ],
    color: 'text-amber-600',
    bg: 'bg-amber-100',
  },
]
const faqs = [
  {
    question: 'How do I become a referral partner?',
    answer:
      "Fill in the partner inquiry form on this page. Our partnerships team will reach out within 48 hours. You'll sign a simple referral agreement and get access to your partner dashboard. There's no upfront cost or investment required.",
  },
  {
    question: 'What commission do referral partners earn?',
    answer:
      "Referral partners earn between 10–20% of the first year's contract value for every organization they refer. The exact percentage depends on your partner tier. Multi-referral partners unlock higher tiers automatically.",
  },
  {
    question: 'Can a therapist or counsellor join the Panha platform?',
    answer:
      'Yes. We welcome RCI-licensed psychologists, clinical psychologists, and certified counsellors. Submit your credentials via the partner form and our clinical team will review your application within 5–7 business days.',
  },
  {
    question: 'Do you offer white-label solutions for HR tech companies?',
    answer:
      "Yes. Enterprise technology partners can license Panha's platform in a white-label configuration — your branding, our infrastructure and clinical network. Contact us for white-label partnership details.",
  },
]
export default function PartnersPage() {
  return (
    <>
      <OrgHero
        badge="Growing Partner Ecosystem"
        headline="Grow With Panha as a Partner"
        highlightWord="Partner"
        subheadline="Join India's fastest-growing mental wellness partner network. Whether you're a consultant, tech company, counsellor, or CSR team — there's a partnership model designed for you."
        primaryCta={{
          label: 'Become a Partner',
          href: '#book-demo',
        }}
        secondaryCta={{
          label: 'Download Partner Deck',
          href: '#book-demo',
        }}
        stats={[
          {
            value: '50+',
            label: 'Active Partners',
          },
          {
            value: '20%',
            label: 'Max Referral Commission',
          },
          {
            value: '48 hrs',
            label: 'Partner Onboarding',
          },
        ]}
        dashboardTitle="Partner Dashboard"
        dashboardSubtitle="Track referrals and earnings"
        dashboardMetrics={[
          {
            label: 'Active Referrals',
            value: '87%',
            color: 'bg-primary',
            percent: 87,
          },
          {
            label: 'Commission Paid',
            value: '₹12.4L',
            color: 'bg-[#F6CE38]',
            percent: 75,
          },
          {
            label: 'Partner Satisfaction',
            value: '96%',
            color: 'bg-green-500',
            percent: 96,
          },
        ]}
      />
      <section className="w-full bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <motion.h2
              initial={{
                opacity: 0,
                y: 16,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              className="text-3xl font-bold md:text-4xl"
            >
              {'Choose Your '}
              <span className="text-primary italic">Partnership Model</span>
            </motion.h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {partnershipTypes.map((item, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 24,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.4,
                  delay: 0.08 * index,
                }}
                className="rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${item.bg}`}>
                  <item.icon className={`h-7 w-7 ${item.color}`} />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="mb-5 text-sm text-muted-foreground">{item.description}</p>
                <ul className="space-y-2">
                  {item.benefits.map((item2, index2) => (
                    <li key={index2} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      {item2}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <TrustPledge />
      <OrgFaq sectionTitle="Partnership FAQs" faqs={faqs} />
      <DemoRequestForm ctaLabel="Apply to Become a Partner →" formId="partner-form" />
      <StickyDemoCta />
    </>
  )
}
