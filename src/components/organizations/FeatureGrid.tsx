import { motion } from 'framer-motion'
import type { OrgFeature } from '@/lib/types'

interface FeatureGridProps {
  id?: string
  sectionTitle: string
  sectionSubtitle?: string
  features: OrgFeature[]
  columns?: 2 | 3 | 4
}

export function FeatureGrid({
  id = 'how-it-works',
  sectionTitle,
  sectionSubtitle,
  features,
  columns = 3,
}: FeatureGridProps) {
  return (
    <section id={id} className="w-full bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <motion.h2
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
            className="mb-4 text-3xl font-bold tracking-tight md:text-4xl"
          >
            {sectionTitle}
          </motion.h2>
          {sectionSubtitle && (
            <motion.p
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
              transition={{
                delay: 0.1,
              }}
              className="text-lg text-muted-foreground"
            >
              {sectionSubtitle}
            </motion.p>
          )}
        </div>
        <div
          className={`grid grid-cols-1 gap-6 ${columns === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'}`}
        >
          {features.map((item, index) => (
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
                delay: 0.08 * index,
                type: 'spring',
                stiffness: 300,
                damping: 24,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: {
                  type: 'spring',
                  stiffness: 400,
                  damping: 25,
                },
              }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br from-primary/3 to-transparent" />
              <motion.div
                className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl ${item.bgClass}`}
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 10,
                }}
              >
                <item.icon className={`h-7 w-7 ${item.colorClass}`} />
              </motion.div>
              <h3 className="mb-3 text-lg font-semibold leading-snug">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
