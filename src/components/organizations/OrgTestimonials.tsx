import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const defaultTestimonials = [
  {
    quote:
      'Panha transformed the way our employees seek mental health support. The anonymity feature was the game changer — utilization went from 12% to 68% in 3 months.',
    name: 'Ananya Kapoor',
    designation: 'Chief HR Officer',
    org: 'TechCorp India (1200 employees)',
    rating: 5,
  },
  {
    quote:
      "Our students were hesitant to talk openly. Panha's anonymous buddy system made it safe. We saw a 40% reduction in academic drop-outs linked to stress.",
    name: 'Dr. Ramesh Verma',
    designation: 'Dean, Student Welfare',
    org: 'Northern Engineering College',
    rating: 5,
  },
  {
    quote:
      'Implementation was seamless — 7 days from signing to going live. The compliance documentation they provided made our inspection effortless.',
    name: 'Sunita Mehra',
    designation: 'Director',
    org: 'Apex Coaching Institute, Delhi',
    rating: 5,
  },
]
export function OrgTestimonials({
  sectionTitle = 'What Our Partners Say',
  testimonials = defaultTestimonials,
}) {
  return (
    <section className="w-full bg-gradient-to-b from-white to-blue-50/40 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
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
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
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
                duration: 0.5,
                delay: 0.12 * index,
              }}
              className="relative flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm"
            >
              <Quote className="mb-4 h-8 w-8 text-primary/30" />
              {item.rating && (
                <div className="mb-3 flex gap-0.5">
                  {Array.from({
                    length: item.rating,
                  }).map((_, index2) => (
                    <Star key={index2} className="h-4 w-4 fill-[#F6CE38] text-[#F6CE38]" />
                  ))}
                </div>
              )}
              <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">“{item.quote}”</p>
              <div className="flex items-center gap-3 border-t border-border pt-5">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/15 text-base font-bold text-primary">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{item.name}</div>
                  <div className="text-xs text-muted-foreground">{item.designation}</div>
                  <div className="text-xs font-medium text-primary">{item.org}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
