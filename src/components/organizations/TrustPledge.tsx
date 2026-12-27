import { motion } from 'framer-motion'
import { Award, Building2, Clock, Eye, Lock, ShieldCheck, UserCheck } from 'lucide-react'

export { Building2 }
const trustPillars = [
  {
    icon: ShieldCheck,
    title: '100% Anonymous',
    desc: 'No identity revealed. Ever.',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: Lock,
    title: 'End-to-End Encrypted',
    desc: 'Military-grade data security',
    color: 'text-purple-600',
    bg: 'bg-purple-100',
  },
  {
    icon: UserCheck,
    title: 'Verified Experts',
    desc: 'RCI licensed professionals',
    color: 'text-green-600',
    bg: 'bg-green-100',
  },
  {
    icon: Clock,
    title: '24×7 Support',
    desc: 'Always available, always safe',
    color: 'text-orange-600',
    bg: 'bg-orange-100',
  },
  {
    icon: Award,
    title: 'DPIIT Recognised',
    desc: 'Government-backed startup',
    color: 'text-blue-700',
    bg: 'bg-blue-100',
  },
  {
    icon: Eye,
    title: 'Zero Data Sharing',
    desc: 'HR sees only aggregated trends',
    color: 'text-rose-600',
    bg: 'bg-rose-100',
  },
]
export function TrustPledge() {
  return (
    <section className="w-full bg-gradient-to-b from-slate-50 to-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center">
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
            className="text-2xl font-bold md:text-3xl"
          >
            Built on <span className="text-primary italic">{'Trust & Safety'}</span>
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
            className="mt-2 text-muted-foreground"
          >
            Every Panha interaction is designed to protect employees first.
          </motion.p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {trustPillars.map((item, index) => (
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
                duration: 0.4,
                delay: 0.07 * index,
                type: 'spring',
                stiffness: 300,
              }}
              whileHover={{
                y: -6,
                scale: 1.03,
                transition: {
                  type: 'spring',
                  stiffness: 400,
                },
              }}
              className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-5 text-center shadow-sm transition-shadow duration-300 hover:shadow-md cursor-default"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg}`}>
                <item.icon className={`h-6 w-6 ${item.color}`} />
              </div>
              <div>
                <div className="text-sm font-semibold">{item.title}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{item.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{
            opacity: 0,
            filter: 'blur(4px)',
          }}
          whileInView={{
            opacity: 1,
            filter: 'blur(0px)',
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-border pt-10"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Recognised by
          </span>
          {[
            {
              label: 'DPIIT',
              color: '#1e40af',
            },
            {
              label: 'MSME',
              color: '#166534',
            },
            {
              label: 'nasscom',
              color: '#dc2626',
            },
            {
              label: 'IIM Ranchi VLP',
              color: '#92400e',
            },
            {
              label: 'DTU Incubated',
              color: '#7c3aed',
            },
          ].map((item, index) => (
            <motion.span
              key={item.label}
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.4,
                delay: 0.4 + 0.1 * index,
                type: 'spring',
              }}
              whileHover={{
                scale: 1.05,
              }}
              className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-bold shadow-sm"
              style={{
                color: item.color,
              }}
            >
              {item.label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
