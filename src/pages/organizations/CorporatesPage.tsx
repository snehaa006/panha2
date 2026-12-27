import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bell,
  BookHeart,
  Brain,
  ChartColumn,
  Headset,
  MessageSquare,
  Presentation,
  TriangleAlert,
  Users,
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
    title: 'Employee Assistance Program (EAP)',
    description:
      '24×7 access to RCI-licensed psychologists, counsellors and psychiatrists. Confidential, zero-paperwork, immediate support.',
    icon: Headset,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
  },
  {
    title: 'AI Companion — Saya',
    description:
      "Panha's empathetic AI companion available 24×7 for instant emotional first-aid, mood check-ins, and guided journaling.",
    icon: Brain,
    colorClass: 'text-purple-600',
    bgClass: 'bg-purple-100',
  },
  {
    title: 'Anonymous Buddy Support',
    description:
      'Trained peer supporters who listen without judgment. Employees talk openly because they stay completely anonymous.',
    icon: MessageSquare,
    colorClass: 'text-green-600',
    bgClass: 'bg-green-100',
  },
  {
    title: 'HR & Admin Dashboard',
    description:
      'Real-time, anonymized insights — mood trends, stress heatmaps, department-level risk alerts, usage analytics, and export-ready reports.',
    icon: ChartColumn,
    colorClass: 'text-chart-2',
    bgClass: 'bg-chart-2/10',
  },
  {
    title: 'Workshops & Webinars',
    description:
      'Expert-led live and recorded sessions on burnout prevention, stress management, mindfulness, leadership wellness, and resilience.',
    icon: Presentation,
    colorClass: 'text-orange-600',
    bgClass: 'bg-orange-100',
  },
  {
    title: 'Burnout & Risk Detection',
    description:
      "Proactive AI-driven alerts when an employee's patterns suggest high burnout risk — enabling early intervention before crisis.",
    icon: TriangleAlert,
    colorClass: 'text-rose-600',
    bgClass: 'bg-rose-100',
  },
  {
    title: 'Peer Support Groups',
    description:
      'Anonymous, moderated group sessions where employees with similar challenges support each other in a safe, structured environment.',
    icon: Users,
    colorClass: 'text-teal-600',
    bgClass: 'bg-teal-100',
  },
  {
    title: 'Manager Mental Health Training',
    description:
      'Upskill your managers to recognize early signs of stress and burnout, and hold compassionate, effective conversations.',
    icon: BookHeart,
    colorClass: 'text-indigo-600',
    bgClass: 'bg-indigo-100',
  },
  {
    title: 'Emergency Escalation Protocol',
    description:
      'Crisis support with immediate escalation to trained professionals. Zero delays when someone needs urgent help.',
    icon: Bell,
    colorClass: 'text-red-600',
    bgClass: 'bg-red-100',
  },
]
const faqs = [
  {
    question: 'How is employee data kept private from HR and management?',
    answer:
      "HR sees only aggregated, anonymized data — like overall mood trends or session counts by department. No individual employee's sessions, chats, or identity is ever revealed. Our system is architected so that individual data is technically inaccessible to the organization.",
  },
  {
    question: 'How long does implementation take?',
    answer:
      "Most organizations go live within 7 business days. We handle onboarding, employee communication templates, QR codes, and customized landing pages. Your IT team's involvement is minimal — no complex integrations required.",
  },
  {
    question: 'What is the minimum contract size?',
    answer:
      'We work with organizations of all sizes. Our Starter plan begins at 50 employees. For larger organizations, we offer custom pricing with volume discounts.',
  },
  {
    question: 'Are your therapists and psychologists certified?',
    answer:
      'Yes. All mental health professionals on Panha are RCI (Rehabilitation Council of India) licensed. Each professional undergoes a rigorous verification and onboarding process before being listed.',
  },
  {
    question: 'Can Panha integrate with our existing HRMS or communication tools?',
    answer:
      'Yes. We support integration with popular HRMS platforms, Slack, Microsoft Teams, and more via our API. Enterprise plans include dedicated integration support.',
  },
  {
    question: 'Is there a free trial available?',
    answer:
      'Yes. We offer a 14-day free pilot for all new organizations. No credit card required. You can experience the full platform before committing.',
  },
]
const steps = [
  {
    step: '01',
    title: 'Book a Demo',
    description:
      'Our partnerships team gives you a 30-minute live walkthrough and builds a custom plan for your organization.',
  },
  {
    step: '02',
    title: 'Launch in 7 Days',
    description:
      'We handle all onboarding — employee invites, QR codes, communication templates. Zero IT burden.',
  },
  {
    step: '03',
    title: 'Measure & Scale',
    description:
      'Track utilization, mood trends, and ROI from your HR dashboard. Scale up as your workforce grows.',
  },
]
export default function CorporatesPage() {
  return (
    <>
      <OrgHero
        badge="Trusted by 500+ Companies across India"
        headline="India's Most Trusted Mental Wellness Platform for Enterprises"
        highlightWord="Mental Wellness"
        subheadline="Reduce burnout, boost productivity, and build a culture of psychological safety — with AI + Human support that employees actually use."
        primaryCta={{
          label: 'Book a Free Demo',
          href: '#book-demo',
        }}
        secondaryCta={{
          label: 'See How It Works',
          href: '#how-it-works',
        }}
        stats={[
          {
            value: '68%',
            label: 'Avg. utilization rate',
          },
          {
            value: '4x',
            label: 'ROI on wellness spend',
          },
          {
            value: '7 days',
            label: 'Average time to launch',
          },
        ]}
        dashboardTitle="HR Wellness Dashboard"
        dashboardSubtitle="Live organizational insights"
        dashboardMetrics={[
          {
            label: 'Employee Engagement',
            value: '87%',
            color: 'bg-primary',
            percent: 87,
          },
          {
            label: 'Burnout Risk Reduction',
            value: '62%',
            color: 'bg-[#F6CE38]',
            percent: 62,
          },
          {
            label: 'Session Completion Rate',
            value: '94%',
            color: 'bg-green-500',
            percent: 94,
          },
        ]}
      />
      <section className="w-full bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                stat: '1 in 5',
                desc: 'Indian employees experience burnout annually',
                icon: '🔥',
              },
              {
                stat: '₹1.96L Cr',
                desc: 'Lost productivity due to mental health in India each year',
                icon: '📉',
              },
              {
                stat: 'Only 12%',
                desc: 'Employees use traditional EAPs due to fear of stigma',
                icon: '😶',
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
          <div className="mt-10 text-center">
            <p className="text-lg text-white/80">
              Traditional EAPs fail because they aren't anonymous, aren't accessible, and aren't engaging.
            </p>
            <p className="mt-2 text-xl font-bold text-white">
              Panha fixes all three — with{' '}
              <span className="text-primary">AI + Human support that works.</span>
            </p>
          </div>
        </div>
      </section>
      <StatsCounter
        stats={[
          {
            value: '500',
            suffix: '+',
            label: 'Companies Partnered',
          },
          {
            value: '50,000',
            suffix: '+',
            label: 'Employees Supported',
          },
          {
            value: '4.8',
            suffix: '★',
            label: 'Platform Rating',
          },
          {
            value: '68',
            suffix: '%',
            label: 'Avg. Utilization Rate',
          },
        ]}
      />
      <FeatureGrid
        sectionTitle="Everything Your Employees Need to Thrive"
        sectionSubtitle="A complete mental wellness ecosystem — not just an app, but a system that works."
        features={features}
        columns={3}
      />
      <section id="how-it-works" className="w-full bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Get Started in 3 Simple Steps</h2>
            <p className="mt-3 text-muted-foreground">
              From first call to full deployment — we handle everything.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((item, index) => (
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
                  delay: 0.15 * index,
                }}
                className="relative flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center shadow-sm"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
                  {item.step}
                </div>
                {index < steps.length - 1 && (
                  <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 md:block">
                    <ArrowRight className="h-6 w-6 text-muted-foreground/40" />
                  </div>
                )}
                <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <OrgTestimonials />
      <TrustPledge />
      <PricingTiers />
      <OrgFaq sectionTitle="Corporate Wellness FAQs" faqs={faqs} />
      <DemoRequestForm orgTypeDefault="Corporate / Startup" />
      <StickyDemoCta />
    </>
  )
}
