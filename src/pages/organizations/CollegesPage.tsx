import { motion } from 'framer-motion'
import {
  Award,
  Bell,
  BookOpen,
  Brain,
  ChartColumn,
  Download,
  Heart,
  MessageSquare,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { DemoRequestForm } from '@/components/organizations/DemoRequestForm'
import { FeatureGrid } from '@/components/organizations/FeatureGrid'
import { OrgFaq } from '@/components/organizations/OrgFaq'
import { OrgHero } from '@/components/organizations/OrgHero'
import { OrgTestimonials } from '@/components/organizations/OrgTestimonials'
import { StatsCounter } from '@/components/organizations/StatsCounter'
import { StickyDemoCta } from '@/components/organizations/StickyDemoCta'
import { TrustPledge } from '@/components/organizations/TrustPledge'

const features = [
  {
    title: 'Anonymous Student Support',
    description:
      'Students share their struggles without fear of judgment or identity reveal. Anonymity drives 5x higher engagement than traditional counselling.',
    icon: ShieldCheck,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
  },
  {
    title: 'Campus Buddy Program',
    description:
      'Train student volunteers as certified peer supporters. Panha provides training, platform access, and supervision by licensed counsellors.',
    icon: Users,
    colorClass: 'text-green-600',
    bgClass: 'bg-green-100',
  },
  {
    title: 'Professional Counsellor Access',
    description:
      'RCI-licensed psychologists available for 1-on-1 sessions via chat, audio, or video. Students book privately — no shared waiting room.',
    icon: Heart,
    colorClass: 'text-rose-600',
    bgClass: 'bg-rose-100',
  },
  {
    title: 'AI Companion — Saya',
    description:
      'Students get instant emotional first-aid, journaling prompts, and coping strategies anytime — especially during late-night exam stress.',
    icon: Brain,
    colorClass: 'text-purple-600',
    bgClass: 'bg-purple-100',
  },
  {
    title: 'Campus Admin Dashboard',
    description:
      'The student welfare department sees aggregated, anonymized trends — academic stress peaks, high-risk signals, hostel wellbeing heatmaps.',
    icon: ChartColumn,
    colorClass: 'text-chart-2',
    bgClass: 'bg-chart-2/10',
  },
  {
    title: 'Emergency Escalation',
    description:
      'When a student signals crisis, trained professionals are immediately alerted. Our protocol ensures no student is left without urgent support.',
    icon: Bell,
    colorClass: 'text-orange-600',
    bgClass: 'bg-orange-100',
  },
  {
    title: 'Career & Academic Stress Support',
    description:
      'Specialized sessions for placement anxiety, exam pressure, hostel homesickness, relationship issues, and career confusion.',
    icon: BookOpen,
    colorClass: 'text-teal-600',
    bgClass: 'bg-teal-100',
  },
  {
    title: 'Awareness Programs',
    description:
      'Expert-led workshops on mental health first aid, de-stigmatization, and how to support a friend in crisis — for students and faculty.',
    icon: MessageSquare,
    colorClass: 'text-indigo-600',
    bgClass: 'bg-indigo-100',
  },
  {
    title: 'Student Ambassador Program',
    description:
      'Build a cohort of mental health champions on campus who spread awareness and normalize help-seeking among peers.',
    icon: Award,
    colorClass: 'text-[#F6CE38]',
    bgClass: 'bg-yellow-100',
  },
]
const faqs = [
  {
    question: 'Can we keep student identity completely anonymous even from our administration?',
    answer:
      'Absolutely. The system is designed so that individual student sessions and chats are technically inaccessible to the institution. Administrators only see aggregated, anonymized insights like average mood scores by hostel block or exam stress peaks by department.',
  },
  {
    question: 'Does Panha help us meet UGC mental health guidelines?',
    answer:
      "Yes. Panha's campus implementation directly addresses UGC's mandatory counselling requirements — including professional counsellor availability, student welfare infrastructure, and crisis escalation protocols. We provide documentation to support your compliance.",
  },
  {
    question: 'What happens during a mental health emergency on campus?',
    answer:
      'Our platform has a 24×7 crisis escalation protocol. When a student signals distress, a trained counsellor is immediately alerted and reaches out. For life-threatening situations, we coordinate with your campus emergency contacts and, if needed, emergency services.',
  },
  {
    question: 'How do students access the platform?',
    answer:
      'Students access Panha via a custom link or QR code — no app download required for the initial interaction. They can also download the Panha app from Google Play. Onboarding takes under 2 minutes with zero personal data required to begin.',
  },
  {
    question: 'Can we sign an MoU with Panha?',
    answer:
      "Yes. All institutional partnerships are formalized through a Memorandum of Understanding (MoU). We can customize the MoU to match your institution's requirements and provide a copy to your governing body or NAAC accreditation committee.",
  },
  {
    question: 'How many students can the platform support?',
    answer:
      'Panha scales from 200 to 100,000+ students. We currently support institutions ranging from 500-seat colleges to multi-campus universities across India.',
  },
]
const testimonials = [
  {
    quote:
      'After implementing Panha, our students stopped hiding their struggles. Hostel counsellor workload dropped by 30% because students were getting support before escalating to crisis.',
    name: 'Dr. Priya Nambiar',
    designation: 'Dean, Student Welfare',
    org: 'Prestige Institute of Engineering, Pune',
    rating: 5,
  },
  {
    quote:
      "The UGC requires us to have a counsellor for every 1000 students. Panha doesn't replace human counsellors — it multiplies their reach 10x. Our NAAC inspection went smoothly.",
    name: 'Prof. Arun Sharma',
    designation: 'Registrar',
    org: 'Maharaja State University',
    rating: 5,
  },
  {
    quote:
      'We signed the MoU in a week. Implementation happened over a long weekend. By Monday, our 4,000 students had access. The campus buddy training was exceptional.',
    name: 'Renu Gupta',
    designation: 'Student Welfare Officer',
    org: 'Delhi Technical University Affiliated College',
    rating: 5,
  },
]
export default function CollegesPage() {
  return (
    <>
      <OrgHero
        badge="Supporting 200+ Campuses Across India"
        headline="Supporting Student Mental Health at Scale"
        highlightWord="Mental Health"
        subheadline="Give every student access to anonymous, professional, and peer support — without the stigma, without the waitlists, and without breaking your budget."
        primaryCta={{
          label: 'Book Campus Demo',
          href: '#book-demo',
        }}
        secondaryCta={{
          label: 'Download MoU Template',
          href: '#book-demo',
        }}
        stats={[
          {
            value: '200+',
            label: 'Campuses Onboarded',
          },
          {
            value: '5x',
            label: 'Higher utilization vs. traditional',
          },
          {
            value: 'UGC',
            label: 'Compliance Ready',
          },
        ]}
        dashboardTitle="Campus Welfare Dashboard"
        dashboardSubtitle="Aggregated student insights"
        dashboardMetrics={[
          {
            label: 'Student Utilization',
            value: '72%',
            color: 'bg-primary',
            percent: 72,
          },
          {
            label: 'Crisis Early Detection',
            value: '89%',
            color: 'bg-green-500',
            percent: 89,
          },
          {
            label: 'Counsellor Satisfaction',
            value: '96%',
            color: 'bg-[#F6CE38]',
            percent: 96,
          },
        ]}
      />
      <section className="w-full bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                stat: '1 in 3',
                desc: 'Indian college students experience depression, anxiety, or both',
                icon: '😔',
              },
              {
                stat: '75%',
                desc: 'Never seek help due to stigma and fear of identity reveal',
                icon: '🤐',
              },
              {
                stat: 'Only 1',
                desc: 'Counsellor for every 1,000+ students in most Indian colleges',
                icon: '🏫',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.1 * index,
                }}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 text-center"
              >
                <div className="mb-3 text-4xl">{item.icon}</div>
                <div className="mb-2 text-3xl font-bold text-[#F6CE38]">{item.stat}</div>
                <div className="text-sm text-white/70">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <StatsCounter
        stats={[
          {
            value: '200',
            suffix: '+',
            label: 'Campuses Partnered',
          },
          {
            value: '1,20,000',
            suffix: '+',
            label: 'Students Supported',
          },
          {
            value: '72',
            suffix: '%',
            label: 'Avg. Utilization Rate',
          },
          {
            value: '24',
            suffix: '×7',
            label: 'Support Available',
          },
        ]}
      />
      <FeatureGrid
        sectionTitle="Everything a Campus Needs for Student Mental Wellness"
        sectionSubtitle="From anonymous peer support to professional counselling to compliance documentation — all in one platform."
        features={features}
        columns={3}
      />
      <section className="w-full bg-primary/5 py-14">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div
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
            className="rounded-2xl border border-primary/20 bg-white p-10 shadow-lg"
          >
            <div className="mb-4 text-4xl">📄</div>
            <h3 className="mb-3 text-2xl font-bold">Ready to Sign an MoU?</h3>
            <p className="mb-6 text-muted-foreground">
              We provide a formal Memorandum of Understanding that satisfies UGC, NAAC, and institutional
              governance requirements. Download our standard template or get a customized one.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#book-demo"
                className="flex items-center gap-2 rounded-full bg-primary px-8 py-3 font-bold text-white shadow-lg transition-all hover:scale-105"
              >
                <Download className="h-4 w-4" />
                Request MoU Template
              </a>
              <a
                href="#book-demo"
                className="rounded-full border border-border px-8 py-3 font-semibold transition-all hover:border-primary hover:text-primary"
              >
                Schedule Campus Demo
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      <OrgTestimonials sectionTitle="What Campus Leaders Say" testimonials={testimonials} />
      <TrustPledge />
      <OrgFaq sectionTitle="Campus Wellness FAQs" faqs={faqs} />
      <DemoRequestForm orgTypeDefault="College / University" ctaLabel="Request Campus Demo →" />
      <StickyDemoCta />
    </>
  )
}
