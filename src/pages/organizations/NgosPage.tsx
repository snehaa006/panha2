import { Award, Brain, ChartColumn, Globe, Heart, MessageSquare, Shield, Users } from 'lucide-react'
import { DemoRequestForm } from '@/components/organizations/DemoRequestForm'
import { FeatureGrid } from '@/components/organizations/FeatureGrid'
import { OrgFaq } from '@/components/organizations/OrgFaq'
import { OrgHero } from '@/components/organizations/OrgHero'
import { OrgTestimonials } from '@/components/organizations/OrgTestimonials'
import { StickyDemoCta } from '@/components/organizations/StickyDemoCta'
import { TrustPledge } from '@/components/organizations/TrustPledge'

const features = [
  {
    title: 'Community Wellbeing Programs',
    description:
      'Structured mental wellness programs for the communities your NGO serves — trauma support, grief counselling, and group healing circles.',
    icon: Heart,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
  },
  {
    title: 'Volunteer Mental Health Support',
    description:
      'Frontline volunteers experience vicarious trauma and burnout. Panha provides confidential support specifically for your volunteer workforce.',
    icon: Users,
    colorClass: 'text-green-600',
    bgClass: 'bg-green-100',
  },
  {
    title: 'Trauma-Informed Counselling',
    description:
      'Specialized sessions for survivors of trauma, violence, displacement, or loss — delivered by trauma-certified psychologists on the Panha platform.',
    icon: Brain,
    colorClass: 'text-purple-600',
    bgClass: 'bg-purple-100',
  },
  {
    title: 'Large-Scale Awareness Campaigns',
    description:
      'Co-branded mental health awareness campaigns for your community — digital, on-ground, and WhatsApp-based. We handle content, your team handles distribution.',
    icon: Globe,
    colorClass: 'text-teal-600',
    bgClass: 'bg-teal-100',
  },
  {
    title: 'Impact Reports & Analytics',
    description:
      'Anonymized impact data for your donor reports, CSR partnerships, and grant applications — showing real numbers on community wellbeing improvements.',
    icon: ChartColumn,
    colorClass: 'text-chart-2',
    bgClass: 'bg-chart-2/10',
  },
  {
    title: 'Grant Partnership Support',
    description:
      'Panha helps NGOs access mental health grants by providing documentation, impact evidence, and co-application support for relevant government schemes.',
    icon: Award,
    colorClass: 'text-[#F6CE38]',
    bgClass: 'bg-yellow-100',
  },
  {
    title: 'Anonymous Community Helpline',
    description:
      'A dedicated helpline for your community members — accessible via QR code, WhatsApp, or web. No registration, no identity disclosure required.',
    icon: MessageSquare,
    colorClass: 'text-orange-600',
    bgClass: 'bg-orange-100',
  },
  {
    title: 'Safe & Ethical Practice',
    description:
      'Every Panha intervention follows WHO and IASP-aligned ethical guidelines for community mental health — protecting vulnerable populations first.',
    icon: Shield,
    colorClass: 'text-rose-600',
    bgClass: 'bg-rose-100',
  },
]
const faqs = [
  {
    question: 'Does Panha have special pricing for NGOs?',
    answer:
      'Yes. We offer a significantly discounted NGO pricing tier. For registered NGOs (with valid 12A/80G certification), we reduce standard pricing by up to 60%. Contact us to discuss your specific situation.',
  },
  {
    question: 'Can Panha support communities that have limited smartphone access?',
    answer:
      'Yes. Our platform works on basic smartphones via a web app (no app download required). For communities with very limited connectivity, we offer WhatsApp-based support integration and offline community health worker training.',
  },
  {
    question: 'Can we use Panha data in our donor reports?',
    answer:
      'Yes. The admin dashboard provides anonymized, aggregated impact reports that can be exported and shared with donors and grant bodies — showing sessions conducted, wellness score improvements, and volunteer utilization.',
  },
]
export default function NgosPage() {
  return (
    <>
      <OrgHero
        badge="Social Impact Mental Health Platform"
        headline="Bringing Mental Wellness to Every Community"
        highlightWord="Mental Wellness"
        subheadline="Support the communities you serve — and the volunteers who make your mission possible — with India's most accessible and impactful mental wellness platform."
        primaryCta={{
          label: 'Partner With Panha',
          href: '#book-demo',
        }}
        secondaryCta={{
          label: 'Learn About NGO Pricing',
          href: '#book-demo',
        }}
        stats={[
          {
            value: 'NGO',
            label: 'Discounted pricing available',
          },
          {
            value: '60%',
            label: 'Off standard pricing for NGOs',
          },
          {
            value: 'CSR',
            label: 'Partnership ready',
          },
        ]}
        dashboardTitle="Community Impact Dashboard"
        dashboardSubtitle="Measuring real wellbeing outcomes"
        dashboardMetrics={[
          {
            label: 'Community Reach',
            value: '82%',
            color: 'bg-primary',
            percent: 82,
          },
          {
            label: 'Volunteer Retention',
            value: '78%',
            color: 'bg-green-500',
            percent: 78,
          },
          {
            label: 'Wellbeing Score Lift',
            value: '65%',
            color: 'bg-[#F6CE38]',
            percent: 65,
          },
        ]}
      />
      <FeatureGrid
        sectionTitle="Built for Social Impact Organizations"
        sectionSubtitle="Flexible, ethical, and accessible — designed to scale with your community mission."
        features={features}
        columns={3}
      />
      <OrgTestimonials
        sectionTitle="NGO Partner Stories"
        testimonials={[
          {
            quote:
              "Our volunteers were burning out faster than we could train new ones. Panha's confidential volunteer support program turned that around — we saw a 40% improvement in volunteer retention in 6 months.",
            name: 'Sunita Iyer',
            designation: 'Executive Director',
            org: 'Umeed Foundation, Mumbai',
            rating: 5,
          },
          {
            quote:
              "The anonymized impact reports Panha generates are exactly what our CSR partners and grant bodies ask for. It's transformed how we demonstrate our mental wellness program's effectiveness.",
            name: 'Rajeev Bose',
            designation: 'Programs Head',
            org: 'Prayas NGO, Kolkata',
            rating: 5,
          },
          {
            quote:
              "We serve trafficking survivors. Panha's trauma-informed approach and their clinical team's sensitivity made this the only platform we trusted to work with our community.",
            name: 'Dr. Asha Pillai',
            designation: 'Clinical Director',
            org: 'Shakti Welfare Trust, Chennai',
            rating: 5,
          },
        ]}
      />
      <TrustPledge />
      <OrgFaq sectionTitle="NGO Partnership FAQs" faqs={faqs} />
      <DemoRequestForm orgTypeDefault="NGO" ctaLabel="Request NGO Partnership →" />
      <StickyDemoCta />
    </>
  )
}
