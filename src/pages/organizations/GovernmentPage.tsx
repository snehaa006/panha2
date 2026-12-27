import { Award, Bell, Building, ChartColumn, FileCheck, Globe, Heart, Shield, Users } from 'lucide-react'
import { DemoRequestForm } from '@/components/organizations/DemoRequestForm'
import { FeatureGrid } from '@/components/organizations/FeatureGrid'
import { OrgFaq } from '@/components/organizations/OrgFaq'
import { OrgHero } from '@/components/organizations/OrgHero'
import { OrgTestimonials } from '@/components/organizations/OrgTestimonials'
import { StickyDemoCta } from '@/components/organizations/StickyDemoCta'
import { TrustPledge } from '@/components/organizations/TrustPledge'

const features = [
  {
    title: 'Citizen Mental Health Access',
    description:
      'A scalable, anonymous mental wellness platform accessible to citizens via web, app, QR codes, and IVRS — ensuring maximum reach across urban and semi-urban populations.',
    icon: Users,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
  },
  {
    title: 'District & State Implementation',
    description:
      'Centralized implementation dashboard allowing state and district administration to monitor program reach, utilization, and impact across all active geographies.',
    icon: Building,
    colorClass: 'text-teal-600',
    bgClass: 'bg-teal-100',
  },
  {
    title: 'Student Wellbeing at Scale',
    description:
      'Campus-wide and district-wide student mental wellness programs aligned with NEP 2020 and state education ministry directives.',
    icon: Heart,
    colorClass: 'text-rose-600',
    bgClass: 'bg-rose-100',
  },
  {
    title: 'Compliance & Regulation Support',
    description:
      'Full documentation supporting NMHP (National Mental Health Policy) compliance — reports, protocols, and data for government audits and ministry reviews.',
    icon: FileCheck,
    colorClass: 'text-green-600',
    bgClass: 'bg-green-100',
  },
  {
    title: 'Analytics & Impact Reports',
    description:
      'State-level dashboards showing program penetration, wellness score trends, and crisis intervention statistics — for policy decisions and CAG reporting.',
    icon: ChartColumn,
    colorClass: 'text-chart-2',
    bgClass: 'bg-chart-2/10',
  },
  {
    title: 'Awareness Campaigns',
    description:
      'Co-branded government awareness drives on mental health de-stigmatization — digital, print, and on-ground campaigns aligned with ministry communication guidelines.',
    icon: Globe,
    colorClass: 'text-indigo-600',
    bgClass: 'bg-indigo-100',
  },
  {
    title: 'Emergency Crisis Protocol',
    description:
      "Integration with state emergency helplines (iCall, Vandrevala, 14416). Panha's platform automatically escalates high-risk citizen interactions to appropriate authorities.",
    icon: Bell,
    colorClass: 'text-orange-600',
    bgClass: 'bg-orange-100',
  },
  {
    title: 'DPIIT & Government Recognized',
    description:
      'Panha is DPIIT-recognized, MSME-registered, and has institutional backing from IIM Ranchi and DTU — giving governments a credible, vetted partner.',
    icon: Award,
    colorClass: 'text-[#F6CE38]',
    bgClass: 'bg-yellow-100',
  },
  {
    title: 'Data Sovereignty & Privacy',
    description:
      'All data stored on Indian servers, compliant with DPDP Act 2023. No foreign data sharing. Full audit trail available for government review.',
    icon: Shield,
    colorClass: 'text-purple-600',
    bgClass: 'bg-purple-100',
  },
]
const faqs = [
  {
    question: "Is Panha compliant with India's data protection laws?",
    answer:
      'Yes. Panha is fully compliant with the Digital Personal Data Protection (DPDP) Act, 2023. All data is stored on Indian servers. We maintain full audit trails and can provide data access logs to authorized government bodies as required by law.',
  },
  {
    question: 'Can Panha scale to serve an entire state or district?',
    answer:
      'Yes. Our infrastructure is designed for large-scale deployment. We have experience deploying to institutions with 100,000+ users. For state-level programs, we provide dedicated implementation teams, local language support, and a custom governance dashboard.',
  },
  {
    question: 'What languages does Panha support?',
    answer:
      'Currently Hindi and English, with ongoing development of regional language support including Tamil, Telugu, Marathi, Bengali, and Kannada for government programs.',
  },
  {
    question: 'How does Panha help with NMHP compliance?',
    answer:
      "Panha's platform generates reports aligned with National Mental Health Policy monitoring requirements — including coverage metrics, service utilization, trained workforce data, and crisis intervention statistics.",
  },
]
export default function GovernmentPage() {
  return (
    <>
      <OrgHero
        badge="DPIIT Recognised | IIM Ranchi & DTU Backed"
        headline="Scaling Mental Wellness for India's Citizens"
        highlightWord="Mental Wellness"
        subheadline="Partner with Panha to deliver accessible, anonymous, and impactful mental health support at district, state, and national scale — fully compliant with DPDP and NMHP frameworks."
        primaryCta={{
          label: 'Request Government Partnership',
          href: '#book-demo',
        }}
        secondaryCta={{
          label: 'Download Capability Document',
          href: '#book-demo',
        }}
        stats={[
          {
            value: 'DPIIT',
            label: 'Government Recognised',
          },
          {
            value: 'DPDP',
            label: 'Act 2023 Compliant',
          },
          {
            value: 'NEP 2020',
            label: 'Aligned Programs',
          },
        ]}
        dashboardTitle="State-Level Wellness Dashboard"
        dashboardSubtitle="Aggregated district-wise insights"
        dashboardMetrics={[
          {
            label: 'Citizen Reach',
            value: '76%',
            color: 'bg-primary',
            percent: 76,
          },
          {
            label: 'Program Compliance',
            value: '100%',
            color: 'bg-green-500',
            percent: 100,
          },
          {
            label: 'Crisis Response Rate',
            value: '97%',
            color: 'bg-[#F6CE38]',
            percent: 97,
          },
        ]}
      />
      <FeatureGrid
        sectionTitle="A Trusted Government Mental Health Partner"
        sectionSubtitle="Scalable, compliant, and designed for public sector deployment."
        features={features}
        columns={3}
      />
      <OrgTestimonials
        sectionTitle="What Government Partners Say"
        testimonials={[
          {
            quote:
              "Panha provided a comprehensive mental wellness solution that could be deployed across our district's schools within 3 weeks. The compliance documentation was impeccable.",
            name: 'Shri Rajesh Kumar IAS',
            designation: 'District Collector',
            org: 'Lucknow District Administration, UP',
            rating: 5,
          },
          {
            quote:
              "We needed a platform that our students could trust to be anonymous. Panha's zero-identity architecture gave us — and our student community — complete confidence.",
            name: 'Dr. Meena Sharma',
            designation: 'Director, Student Welfare',
            org: 'State Education Department, Rajasthan',
            rating: 5,
          },
          {
            quote:
              'The analytics dashboard gave our team exactly what we needed for our quarterly ministry report — actionable data with full privacy protection for citizens.',
            name: 'Arun Gupta',
            designation: 'Program Officer',
            org: 'Ministry of Health & Family Welfare (State Unit)',
            rating: 5,
          },
        ]}
      />
      <TrustPledge />
      <OrgFaq sectionTitle="Government Partnership FAQs" faqs={faqs} />
      <DemoRequestForm orgTypeDefault="Government" ctaLabel="Request Government Partnership →" />
      <StickyDemoCta />
    </>
  )
}
