import { Link } from 'react-router'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  ChartColumn,
  Globe,
  GraduationCap,
  Heart,
  School,
  Shield,
  Users,
  Building2,
} from 'lucide-react'
import { DemoRequestForm } from '@/components/organizations/DemoRequestForm'
import { OrgHero } from '@/components/organizations/OrgHero'
import { StickyDemoCta } from '@/components/organizations/StickyDemoCta'
import { TrustPledge } from '@/components/organizations/TrustPledge'

const segments = [
  {
    icon: Building2,
    title: 'Corporates & Startups',
    description: 'Employee mental wellness, EAP, burnout prevention, HR analytics dashboard.',
    href: '/for-organizations/corporates',
    badge: 'Most Popular',
    badgeColor: 'bg-primary text-white',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: GraduationCap,
    title: 'Colleges & Universities',
    description: 'Anonymous student support, campus buddy, UGC compliance, MoU-ready.',
    href: '/for-organizations/colleges',
    color: 'text-purple-600',
    bg: 'bg-purple-100',
  },
  {
    icon: BookOpen,
    title: 'Coaching Institutes',
    description: 'Government compliance, crisis protocol, QR posters, inspection documentation.',
    href: '/for-organizations/coaching',
    badge: 'Highest Demand',
    badgeColor: 'bg-rose-500 text-white',
    color: 'text-rose-600',
    bg: 'bg-rose-100',
  },
  {
    icon: School,
    title: 'Schools',
    description: 'Child-safe support, bullying prevention, teacher training, parent counselling.',
    href: '/for-organizations/schools',
    color: 'text-green-600',
    bg: 'bg-green-100',
  },
  {
    icon: Heart,
    title: 'NGOs',
    description: 'Community wellbeing, volunteer support, trauma counselling, impact reports.',
    href: '/for-organizations/ngos',
    color: 'text-orange-600',
    bg: 'bg-orange-100',
  },
  {
    icon: Globe,
    title: 'Government',
    description: 'Citizen support, state-scale deployment, DPDP compliant, NMHP aligned.',
    href: '/for-organizations/government',
    color: 'text-teal-600',
    bg: 'bg-teal-100',
  },
  {
    icon: Users,
    title: 'Partner With Panha',
    description: 'Referral partnerships, integrations, technology licensing, CSR collaborations.',
    href: '/for-organizations/partners',
    color: 'text-indigo-600',
    bg: 'bg-indigo-100',
  },
]
const platformStats = [
  {
    icon: Shield,
    title: '100% Anonymous',
    description:
      "The only platform where employees and students actually use mental health support — because they trust it's private.",
  },
  {
    icon: Users,
    title: 'AI + Human',
    description:
      'AI for instant, 24×7 emotional first-aid. Human experts for depth. Together, they cover every moment of need.',
  },
  {
    icon: ChartColumn,
    title: 'Measurable ROI',
    description:
      'HR and admin dashboards show real utilization data, wellness trends, and impact metrics — not just feel-good reports.',
  },
]
export default function OrganizationsPage() {
  return (
    <>
      <OrgHero
        badge="Trusted by 500+ Organizations across India"
        headline="India's Most Trusted Wellness Platform for Organizations"
        highlightWord="Organizations"
        subheadline="Whether you run a startup, a school, a coaching institute, or a government body — Panha's AI + Human emotional wellness platform adapts to your exact needs."
        primaryCta={{
          label: 'Book a Free Demo',
          href: '#book-demo',
        }}
        secondaryCta={{
          label: 'View All Solutions',
          href: '#solutions',
        }}
        stats={[
          {
            value: '500+',
            label: 'Organizations',
          },
          {
            value: '50,000+',
            label: 'Lives Impacted',
          },
          {
            value: '4.8★',
            label: 'Platform Rating',
          },
        ]}
      />
      <section id="solutions" className="w-full bg-white py-20">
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
              {'Find Your '}
              <span className="text-primary italic">Organization Type</span>
            </motion.h2>
            <motion.p
              initial={{
                opacity: 0,
                y: 12,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.1,
              }}
              className="mt-3 text-muted-foreground"
            >
              Each solution is tailored to the specific needs, regulations, and culture of your organization.
            </motion.p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {segments.map((item, index) => (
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
                  delay: 0.07 * index,
                }}
              >
                <Link
                  to={item.href}
                  className="group relative flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/30"
                >
                  {item.badge && (
                    <span
                      className={`absolute -top-3 right-4 rounded-full px-3 py-1 text-xs font-bold ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  )}
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${item.bg} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <item.icon className={`h-7 w-7 ${item.color}`} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                  <p className="mb-4 flex-1 text-sm text-muted-foreground">{item.description}</p>
                  <div
                    className={`flex items-center gap-1 text-sm font-semibold ${item.color} transition-gap group-hover:gap-2`}
                  >
                    {'Explore Solution '}
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">Why Organizations Choose Panha</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {platformStats.map((item, index) => (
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
                  delay: 0.12 * index,
                }}
                className="rounded-2xl border border-white/10 bg-white/5 p-7"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-white/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <TrustPledge />
      <DemoRequestForm ctaLabel="Book Free Organizational Demo →" />
      <StickyDemoCta />
    </>
  )
}
