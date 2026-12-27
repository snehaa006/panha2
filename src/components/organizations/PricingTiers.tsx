import { motion } from 'framer-motion'
import { Check, Zap } from 'lucide-react'

const defaultTiers = [
  {
    name: 'Starter',
    price: '₹49',
    priceNote: 'per employee / month',
    description: 'Perfect for small teams getting started with mental wellness.',
    features: [
      'Up to 100 employees',
      'Anonymous chat support',
      'Buddy sessions (2/month)',
      'Basic mood tracking',
      'Monthly wellness report',
      'Email support',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Growth',
    price: '₹89',
    priceNote: 'per employee / month',
    description: 'For growing organizations that need more depth and analytics.',
    features: [
      'Up to 500 employees',
      'All Starter features',
      'Unlimited buddy sessions',
      'Professional therapist access',
      'Weekly analytics dashboard',
      'Workshops & webinars (4/year)',
      'Priority support',
    ],
    cta: 'Book Demo',
  },
  {
    name: 'Professional',
    price: '₹129',
    priceNote: 'per employee / month',
    description: 'The complete wellness platform for mid-size enterprises.',
    features: [
      'Up to 2,000 employees',
      'All Growth features',
      'AI Companion 24×7',
      'Psychologist + Psychiatrist access',
      'Department-level insights',
      'Manager training program',
      'Dedicated account manager',
      'Workshops & webinars (12/year)',
      'Custom branding',
    ],
    cta: 'Book Demo',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Tailored for large enterprises, institutions, and government bodies.',
    features: [
      'Unlimited users',
      'All Professional features',
      'Multi-location support',
      'SSO & API integration',
      'Custom MoU & SLA',
      'On-site workshops',
      'White-label option',
      'Dedicated clinical team',
      '24×7 crisis escalation',
    ],
    cta: 'Talk to Sales',
  },
]
export function PricingTiers({
  sectionTitle = 'Simple, Transparent Pricing',
  sectionSubtitle = 'No hidden fees. Start with a free pilot. Scale as you grow.',
  tiers = defaultTiers,
  ctaHref = '#book-demo',
}) {
  return (
    <section className="w-full bg-gradient-to-b from-white to-slate-50 py-20">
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
            {sectionTitle}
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
            className="mt-3 text-lg text-muted-foreground"
          >
            {sectionSubtitle}
          </motion.p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {tiers.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 28,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: 0.1 * index,
              }}
              className={`relative flex flex-col rounded-2xl border p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${item.highlighted ? 'border-primary bg-primary text-white shadow-xl shadow-primary/20' : 'border-border bg-card'}`}
            >
              {item.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 rounded-full bg-[#F6CE38] px-3 py-1 text-xs font-bold text-gray-900">
                    <Zap className="h-3 w-3" />
                    Most Popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className={`text-lg font-bold ${item.highlighted ? 'text-white' : ''}`}>{item.name}</h3>
                <div className="mt-3 flex items-end gap-1">
                  <span className={`text-4xl font-bold ${item.highlighted ? 'text-white' : 'text-primary'}`}>
                    {item.price}
                  </span>
                  {item.priceNote && (
                    <span
                      className={`mb-1 text-xs ${item.highlighted ? 'text-white/70' : 'text-muted-foreground'}`}
                    >
                      {item.priceNote}
                    </span>
                  )}
                </div>
                <p className={`mt-2 text-sm ${item.highlighted ? 'text-white/80' : 'text-muted-foreground'}`}>
                  {item.description}
                </p>
              </div>
              <ul className="mb-7 flex-1 space-y-3">
                {item.features.map((item2, index2) => (
                  <li key={index2} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`mt-0.5 h-4 w-4 flex-shrink-0 ${item.highlighted ? 'text-[#F6CE38]' : 'text-primary'}`}
                    />
                    <span className={item.highlighted ? 'text-white/90' : ''}>{item2}</span>
                  </li>
                ))}
              </ul>
              <a
                href={ctaHref}
                className={`block w-full rounded-xl py-3 text-center text-sm font-bold transition-all duration-300 hover:scale-105 ${item.highlighted ? 'bg-white text-primary hover:bg-white/90' : 'bg-primary text-white hover:bg-primary/90'}`}
              >
                {item.cta}
              </a>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          {'All plans include a '}
          <strong>14-day free pilot</strong>. No credit card required.{' '}
          <a href={ctaHref} className="text-primary underline">
            Talk to sales for custom pricing.
          </a>
        </p>
      </div>
    </section>
  )
}
