import { motion } from 'framer-motion'
import { Building2, ShieldCheck, Star, TrendingUp, Users } from 'lucide-react'
import type { CallToAction } from '@/lib/types'

export { Building2 }
const defaultMetrics = [
  {
    label: 'Employee Engagement',
    value: '87%',
    color: 'bg-primary',
    percent: 87,
  },
  {
    label: 'Burnout Reduction',
    value: '62%',
    color: 'bg-accent',
    percent: 62,
  },
  {
    label: 'Session Completion',
    value: '94%',
    color: 'bg-chart-2',
    percent: 94,
  },
]
interface OrgHeroProps {
  badge?: string
  headline: string
  highlightWord?: string
  subheadline: string
  primaryCta: CallToAction
  secondaryCta?: CallToAction
  stats?: { value: string; label: string }[]
  dashboardTitle?: string
  dashboardSubtitle?: string
  dashboardMetrics?: { label: string; value: string; color: string; percent: number }[]
}

export function OrgHero({
  badge = 'Trusted by 500+ Organizations',
  headline,
  highlightWord,
  subheadline,
  primaryCta,
  secondaryCta,
  stats,
  dashboardTitle = 'Wellness Dashboard',
  dashboardSubtitle = 'Real-time organizational insights',
  dashboardMetrics = defaultMetrics,
}: OrgHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-blue-50/60 via-white to-yellow-50/30 pt-8 pb-16 md:pb-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-accent/12 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #0073B1 1px, transparent 1px), linear-gradient(to bottom, #0073B1 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex flex-1 flex-col gap-6 text-center lg:text-left">
            <motion.div
              initial={{
                opacity: 0,
                y: 16,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
              }}
              className="flex justify-center lg:justify-start"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 text-sm font-semibold text-primary">
                <Star className="h-3.5 w-3.5 fill-primary" />
                {badge}
              </span>
            </motion.div>
            <motion.h1
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.1,
              }}
              className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl"
            >
              {(() => {
                if (!highlightWord) return headline
                const headlineParts = headline.split(highlightWord)
                return (
                  <>
                    {headlineParts[0]}
                    <span className="text-primary italic">{highlightWord}</span>
                    {headlineParts[1]}
                  </>
                )
              })()}
            </motion.h1>
            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
              className="mx-auto max-w-xl text-lg text-muted-foreground lg:mx-0"
            >
              {subheadline}
            </motion.p>
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.3,
              }}
              className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <a
                href={primaryCta.href}
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-105 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
              >
                {primaryCta.label}
              </a>
              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center rounded-full border border-border bg-white px-8 py-3.5 text-base font-semibold text-foreground shadow-sm transition-all duration-300 hover:scale-105 hover:border-primary/30 hover:bg-primary/5"
                >
                  {secondaryCta.label}
                </a>
              )}
            </motion.div>
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.6,
                delay: 0.5,
              }}
              className="flex flex-wrap items-center justify-center gap-4 pt-2 lg:justify-start"
            >
              {[
                {
                  icon: <ShieldCheck className="h-4 w-4" />,
                  label: '100% Anonymous',
                },
                {
                  icon: <ShieldCheck className="h-4 w-4" />,
                  label: 'End-to-End Encrypted',
                },
                {
                  icon: <Building2 className="h-4 w-4" />,
                  label: 'DPIIT Recognised',
                },
              ].map((item) => (
                <span
                  key={item.label}
                  className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
                >
                  <span className="text-primary">{item.icon}</span>
                  {item.label}
                </span>
              ))}
            </motion.div>
            {stats && stats.length > 0 && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 16,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: 0.6,
                }}
                className="flex flex-wrap items-center justify-center gap-6 border-t border-border/60 pt-6 lg:justify-start"
              >
                {stats.map((item, index) => (
                  <div key={index} className="text-center lg:text-left">
                    <div className="text-2xl font-bold text-primary">{item.value}</div>
                    <div className="text-xs text-muted-foreground">{item.label}</div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
          <motion.div
            className="relative w-full max-w-md flex-shrink-0 lg:max-w-lg"
            initial={{
              opacity: 0,
              scale: 0.92,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
          >
            <div className="absolute inset-0 -z-10 rounded-3xl bg-primary/12 blur-3xl" />
            <div className="rounded-2xl border border-border bg-card p-6 shadow-2xl">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{dashboardTitle}</h3>
                  <p className="text-xs text-muted-foreground">{dashboardSubtitle}</p>
                </div>
                <span className="ml-auto rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700">
                  Live
                </span>
              </div>
              <div className="space-y-4">
                {dashboardMetrics.map((item, index) => (
                  <div key={index}>
                    <div className="mb-1.5 flex justify-between text-sm font-medium">
                      <span>{item.label}</span>
                      <span className="text-primary font-bold">{item.value}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        className={`h-full rounded-full ${item.color}`}
                        initial={{
                          width: 0,
                        }}
                        animate={{
                          width: `${item.percent}%`,
                        }}
                        transition={{
                          duration: 1.2,
                          delay: 0.5 + 0.15 * index,
                          ease: 'easeOut',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  {
                    label: 'Active Users',
                    value: '1,247',
                    icon: <Users className="h-4 w-4 text-primary" />,
                  },
                  {
                    label: 'Sessions',
                    value: '382',
                    icon: (
                      <TrendingUp
                        className="h-4 w-4 text-accent"
                        style={{
                          color: '#F6CE38',
                        }}
                      />
                    ),
                  },
                  {
                    label: 'Satisfaction',
                    value: '4.9★',
                    icon: <Star className="h-4 w-4 text-green-500" />,
                  },
                ].map((item, index) => (
                  <div key={index} className="rounded-xl bg-muted/50 p-3 text-center">
                    <div className="mb-1 flex justify-center">{item.icon}</div>
                    <div className="text-base font-bold">{item.value}</div>
                    <div className="text-[10px] text-muted-foreground">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 1.2,
              }}
              className="absolute -right-4 -top-4 flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2 shadow-lg"
            >
              <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-500" />
              <span className="text-xs font-semibold text-gray-700">24×7 Support Active</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
