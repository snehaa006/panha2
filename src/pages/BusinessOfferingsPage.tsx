import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookHeart,
  BookOpenCheck,
  BrainCircuit,
  Building,
  ChartColumn,
  ChartLine,
  CircleCheck,
  GraduationCap,
  Headset,
  MessageCircleHeart,
  Presentation,
  Users,
  UsersRound,
} from 'lucide-react'
import VideoStories from '@/components/home/VideoStories'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { faqCategories } from '@/data/faqs'

function EmployerHero() {
  return (
    <section className="relative flex flex-col lg:flex-row items-center justify-between min-h-[85vh] w-full max-w-7xl mx-auto px-6 py-12 gap-12 overflow-hidden mt-8">
      <div className="flex-1 flex flex-col gap-6 z-10 text-center lg:text-left">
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
          }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            {'Empower Your Workforce with '}
            <br />
            <span className="text-primary italic">Comprehensive Wellness</span>
          </h1>
        </motion.div>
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
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0"
        >
          Boost productivity, reduce burnout, and foster a culture of well-being with Panhacare's tailored B2B
          emotional wellness programs.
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
            delay: 0.4,
          }}
          className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-4"
        >
          <a
            href="#book-demo"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg w-full sm:w-auto"
          >
            Book a Demo
          </a>
          <a
            href="#how-it-works"
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg w-full sm:w-auto"
          >
            Learn More
          </a>
        </motion.div>
      </div>
      <motion.div
        className="flex-1 w-full max-w-md lg:max-w-none relative"
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
          delay: 0.3,
        }}
      >
        <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl transform scale-110 -z-10" />
        <div className="relative bg-card rounded-2xl shadow-2xl p-6 border border-border">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Workplace ROI</h3>
              <p className="text-sm text-muted-foreground">Up to 4x return on wellness investment</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              {
                label: 'Employee Engagement',
                value: '85%',
                color: 'bg-primary',
              },
              {
                label: 'Reduced Absenteeism',
                value: '40%',
                color: 'bg-accent',
              },
              {
                label: 'Stress Reduction',
                value: '65%',
                color: 'bg-chart-1',
              },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${item.color} rounded-full`}
                    initial={{
                      width: 0,
                    }}
                    animate={{
                      width: item.value,
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.5 + 0.2 * index,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
const offerings = [
  {
    title: 'Employee Assistance Program (EAP)',
    description: '24/7 access to a network of certified psychologists and counselors for immediate support.',
    icon: Headset,
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    title: '1-on-1 Confidential Therapy',
    description:
      'Private and secure counseling sessions via chat, voice, or video to address stress and burnout.',
    icon: Users,
    color: 'text-accent',
    bg: 'bg-accent/10',
  },
  {
    title: 'Workshops & Webinars',
    description:
      'Expert-led sessions focused on skill-building, resilience, and promoting a culture of well-being.',
    icon: Presentation,
    color: 'text-chart-1',
    bg: 'bg-chart-1/10',
  },
  {
    title: 'Organization Analytics',
    description:
      'Data-driven insights and reporting for HR to understand organizational wellness trends (aggregated & anonymous).',
    icon: ChartColumn,
    color: 'text-chart-2',
    bg: 'bg-chart-2/10',
  },
  {
    title: 'Self-Help Tools',
    description: 'A library of resources, assessments, and learning modules for proactive self-care.',
    icon: BookHeart,
    color: 'text-chart-3',
    bg: 'bg-chart-3/10',
  },
  {
    title: 'Specialized Interventions',
    description:
      'Tailored programs for leadership training, crisis management, and specific organizational needs.',
    icon: Building,
    color: 'text-chart-4',
    bg: 'bg-chart-4/10',
  },
]
function OfferingsGrid() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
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
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Comprehensive Solutions for Your Organization
        </motion.h2>
        <motion.p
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
            delay: 0.1,
          }}
          className="text-muted-foreground text-lg"
        >
          We provide a holistic approach to employee mental health, combining technology with human empathy.
        </motion.p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {offerings.map((item, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 30,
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
            className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group"
          >
            <div
              className={`w-14 h-14 rounded-xl ${item.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
            >
              <item.icon className={`w-7 h-7 ${item.color}`} />
            </div>
            <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
function HowItWorks() {
  const [audience, setAudience] = useState<'employer' | 'employee'>('employer')
  const content = {
    employer: {
      title: 'For Employers & HR',
      description: 'A seamless process to integrate and monitor organizational wellness.',
      steps: [
        'Schedule a consultation to assess organizational needs.',
        'Customized program design (EAP, workshops, analytics).',
        'Effortless employee onboarding via secure company portals.',
        'Track aggregated wellness data through a dedicated HR dashboard.',
        'Ongoing support and quarterly review of ROI and engagement.',
      ],
      imageColor: 'bg-primary/20',
      primaryColor: 'bg-primary',
    },
    employee: {
      title: 'For Employees',
      description: 'Confidential, accessible, and empathetic support when they need it most.',
      steps: [
        'Anonymous sign-up using company credentials.',
        'Take initial self-assessments to identify focus areas.',
        'Match with the right certified expert in under 60 seconds.',
        'Engage in 1-on-1 counseling via chat, audio, or video.',
        'Access daily resources, habit trackers, and exclusive webinars.',
      ],
      imageColor: 'bg-accent/20',
      primaryColor: 'bg-accent',
    },
  }[audience]
  return (
    <section className="w-full bg-muted/30 py-20" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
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
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            How It Works
          </motion.h2>
          <motion.p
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
            className="text-muted-foreground text-lg"
          >
            Designed for maximum impact and seamless adoption.
          </motion.p>
        </div>
        <div className="flex justify-center mb-12">
          <div className="bg-background border border-border p-1 rounded-full inline-flex relative shadow-sm">
            <button
              onClick={() => setAudience('employer')}
              className={`relative z-10 px-8 py-3 rounded-full font-medium transition-colors ${audience === 'employer' ? 'text-primary-foreground' : 'text-foreground hover:text-primary'}`}
            >
              {audience === 'employer' && (
                <motion.div
                  layoutId="flowTab"
                  className="absolute inset-0 bg-primary rounded-full -z-10"
                  transition={{
                    type: 'spring',
                    bounce: 0.2,
                    duration: 0.6,
                  }}
                />
              )}
              For Employers
            </button>
            <button
              onClick={() => setAudience('employee')}
              className={`relative z-10 px-8 py-3 rounded-full font-medium transition-colors ${audience === 'employee' ? 'text-primary-foreground' : 'text-foreground hover:text-primary'}`}
            >
              {audience === 'employee' && (
                <motion.div
                  layoutId="flowTab"
                  className="absolute inset-0 bg-primary rounded-full -z-10"
                  transition={{
                    type: 'spring',
                    bounce: 0.2,
                    duration: 0.6,
                  }}
                />
              )}
              For Employees
            </button>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div
            key={audience}
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className="flex-1 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-semibold">{content.title}</h3>
            <p className="text-muted-foreground text-lg">{content.description}</p>
            <div className="space-y-4 mt-8">
              {content.steps.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.1 * index + 0.2,
                  }}
                  className="flex gap-4 items-start bg-card p-4 rounded-xl border border-border/50 shadow-sm"
                >
                  <CircleCheck
                    className={`w-6 h-6 shrink-0 mt-0.5 ${audience === 'employer' ? 'text-primary' : 'text-accent'}`}
                  />
                  <p className="text-card-foreground font-medium">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            key={`${audience}-image`}
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.6,
            }}
            className="flex-1 w-full"
          >
            <div
              className={`aspect-square md:aspect-[4/3] rounded-3xl ${content.imageColor} relative overflow-hidden flex items-center justify-center p-8 border border-border/50 shadow-inner`}
            >
              <div className="w-full h-full bg-card rounded-2xl shadow-xl flex flex-col p-6">
                <div className="h-8 w-1/3 bg-muted rounded mb-6" />
                <div className="flex-1 flex gap-4">
                  <div className="w-1/3 h-full bg-muted/50 rounded-xl" />
                  <div className="flex-1 space-y-4">
                    <div className="h-24 bg-muted/50 rounded-xl w-full" />
                    <div className="h-24 bg-muted/50 rounded-xl w-full" />
                    <div className="h-24 bg-muted/50 rounded-xl w-full" />
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-background/80 backdrop-blur-sm px-6 py-3 rounded-full font-semibold shadow-lg">
                    {audience === 'employer' ? 'HR Dashboard View' : 'Employee App View'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
function EmployerCta() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-24" id="book-demo">
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.7,
        }}
        className="bg-primary rounded-3xl overflow-hidden relative"
      >
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cta-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-pattern)" />
          </svg>
        </div>
        <div className="relative z-10 px-8 py-16 md:py-20 flex flex-col items-center text-center text-primary-foreground max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Transform Your Workplace?</h2>
          <p className="text-lg md:text-xl opacity-90 mb-10 max-w-2xl">
            Join forward-thinking companies that prioritize employee mental health. Schedule a demo today to
            see how Panhacare can integrate seamlessly into your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              to="mailto:contact@panhacare.com?subject=Workplace%20Demo%20Request"
              className="bg-background text-foreground hover:bg-muted font-bold text-lg py-4 px-10 rounded-full transition-transform transform hover:scale-105 shadow-xl flex items-center justify-center gap-2"
            >
              {'Book a Demo '}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <p className="mt-6 text-sm opacity-80">
            No commitment required. We'll tailor a plan that fits your exact needs.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
function ImpactStats() {
  return (
    <section className="relative flex flex-col lg:flex-row items-center justify-between min-h-[85vh] w-full max-w-7xl mx-auto px-6 py-12 gap-12 overflow-hidden mt-8">
      <div className="flex-1 flex flex-col gap-6 z-10 text-center lg:text-left">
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
          }}
        >
          <div className="inline-block px-4 py-1.5 mb-4 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm">
            {'B2B Campus & Institute Solutions'}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            {'Empower Student Success with '}
            <br />
            <span className="text-primary italic">Holistic Well-being</span>
          </h1>
        </motion.div>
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
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed"
        >
          Build resilient campuses, improve academic outcomes, and provide comprehensive mental health support
          for your students and faculty with Panhacare.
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
            delay: 0.4,
          }}
          className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-6"
        >
          <a
            href="#book-demo"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-primary/25 w-full sm:w-auto text-center"
          >
            Partner With Us
          </a>
          <a
            href="#campus-offerings"
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg w-full sm:w-auto text-center"
          >
            Explore Offerings
          </a>
        </motion.div>
      </div>
      <motion.div
        className="flex-1 w-full max-w-md lg:max-w-none relative"
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
          delay: 0.3,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-3xl transform scale-110 -z-10" />
        <div className="relative bg-card/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="flex items-center gap-5 mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-primary/30 to-accent/30 rounded-2xl flex items-center justify-center shadow-inner">
              <svg
                className="w-7 h-7 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 14l9-5-9-5-9 5 9 5zm0 0v6"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-xl text-card-foreground">Campus Impact</h3>
              <p className="text-sm text-muted-foreground font-medium">Elevating Institutional Excellence</p>
            </div>
          </div>
          <div className="space-y-6">
            {[
              {
                label: 'Student Retention',
                value: '92%',
                color: 'bg-primary',
              },
              {
                label: 'Academic Performance',
                value: '35%',
                color: 'bg-accent',
              },
              {
                label: 'Counseling Accessibility',
                value: '100%',
                color: 'bg-chart-1',
              },
            ].map((item, index) => (
              <div key={index} className="space-y-3">
                <div className="flex justify-between text-sm font-semibold text-card-foreground/80">
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
                <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full ${item.color} rounded-full`}
                    initial={{
                      width: 0,
                    }}
                    animate={{
                      width: item.value,
                    }}
                    transition={{
                      duration: 1.2,
                      delay: 0.5 + 0.2 * index,
                      ease: 'easeOut',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
const campusOfferings = [
  {
    title: '24/7 Student Support',
    description:
      'Round-the-clock access to certified counselors via chat, voice, or video for immediate emotional support.',
    icon: MessageCircleHeart,
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    title: 'Academic Stress Management',
    description:
      'Specialized cognitive behavioral therapies tailored to combat exam anxiety and academic burnout.',
    icon: BrainCircuit,
    color: 'text-accent',
    bg: 'bg-accent/10',
  },
  {
    title: 'On-Campus Workshops',
    description:
      'Expert-led seminars focusing on resilience, peer support, and holistic student development.',
    icon: GraduationCap,
    color: 'text-chart-1',
    bg: 'bg-chart-1/10',
  },
  {
    title: 'Campus Analytics Dashboard',
    description:
      'Anonymized, aggregate data insights for administrators to track and improve the overall campus wellness index.',
    icon: ChartLine,
    color: 'text-chart-2',
    bg: 'bg-chart-2/10',
  },
  {
    title: 'Self-Help Digital Library',
    description:
      'A rich repository of resources, guided meditations, and assessments accessible anywhere, anytime.',
    icon: BookOpenCheck,
    color: 'text-chart-3',
    bg: 'bg-chart-3/10',
  },
  {
    title: 'Faculty Sensitization',
    description:
      'Training programs designed to help faculty and staff identify and support students in distress effectively.',
    icon: UsersRound,
    color: 'text-chart-4',
    bg: 'bg-chart-4/10',
  },
]
function CampusOfferings() {
  return (
    <section id="campus-offerings" className="w-full max-w-7xl mx-auto px-6 py-24">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.div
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
          className="inline-block px-4 py-1.5 mb-6 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium text-sm"
        >
          Holistic Campus Ecosystem
        </motion.div>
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
          transition={{
            delay: 0.1,
          }}
          className="text-3xl md:text-5xl font-bold mb-6 tracking-tight"
        >
          Comprehensive Solutions for Educational Institutions
        </motion.h2>
        <motion.p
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
            delay: 0.2,
          }}
          className="text-muted-foreground text-lg md:text-xl leading-relaxed"
        >
          We bridge the gap between academic pressure and emotional resilience, providing a 360° approach to
          student and faculty mental well-being.
        </motion.p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {campusOfferings.map((item, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 30,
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
            className="group relative bg-card border border-border/50 p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
          >
            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 bg-gradient-to-br ${item.bg.replace('/10', '')}`}
            />
            <div className="relative z-10">
              <div
                className={`w-16 h-16 rounded-2xl ${item.bg} flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
              >
                <item.icon className={`w-8 h-8 ${item.color}`} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-[15px]">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
const campusSteps = [
  {
    number: '01',
    title: 'Campus Needs Assessment',
    description:
      "We begin with a comprehensive analysis of your institution's specific mental health needs, surveying both student demographics and faculty readiness to create a customized wellness blueprint.",
  },
  {
    number: '02',
    title: 'Seamless Integration & Onboarding',
    description:
      'Our dedicated implementation team ensures a smooth rollout, integrating Panhacare resources into your existing campus portals and conducting introductory sessions for students and staff.',
  },
  {
    number: '03',
    title: 'Continuous Engagement',
    description:
      "We don't just set it and forget it. We run monthly on-campus awareness campaigns, digital nudges, and targeted workshops to ensure high utilization and break the stigma around mental health.",
  },
  {
    number: '04',
    title: 'Impact Measurement',
    description:
      'Access a real-time dashboard to monitor anonymized engagement metrics, track the reduction in campus stress levels, and calculate the ROI on student retention and academic performance.',
  },
]
function CampusSteps() {
  return (
    <section className="w-full bg-accent/5 py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-b from-primary/5 to-transparent rounded-bl-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-t from-accent/5 to-transparent rounded-tr-full pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 lg:pr-12">
            <motion.div
              initial={{
                opacity: 0,
                x: -30,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
              }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                {'A Partnership Built for '}
                <br />
                <span className="text-accent">Long-Term Impact</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Deploying a campus-wide wellness program can be daunting. We've streamlined the process into
                four actionable phases, ensuring rapid adoption and measurable results from day one.
              </p>
              <div className="space-y-4">
                {[
                  'Tailored to your student demographic',
                  'HIPAA & FERPA compliant data handling',
                  'Dedicated Campus Success Manager',
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      y: 10,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: 0.2 + 0.1 * index,
                    }}
                    className="flex items-center gap-3"
                  >
                    <CircleCheck className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="text-card-foreground font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
          <div className="flex-1 w-full">
            <div className="relative">
              <div className="hidden md:block absolute left-8 top-8 bottom-8 w-0.5 bg-border/60" />
              <div className="space-y-12">
                {campusSteps.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      y: 30,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                      margin: '-100px',
                    }}
                    transition={{
                      duration: 0.5,
                      delay: 0.15 * index,
                    }}
                    className="relative flex flex-col md:flex-row gap-6 md:gap-10 group"
                  >
                    <div className="flex-shrink-0 z-10">
                      <div className="w-16 h-16 rounded-2xl bg-card border-2 border-primary/20 flex items-center justify-center text-xl font-bold text-primary shadow-sm group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
                        {item.number}
                      </div>
                    </div>
                    <div className="pt-2">
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-[16px]">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
function CampusCta() {
  return (
    <section id="book-demo" className="w-full max-w-6xl mx-auto px-6 py-24">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.6,
        }}
        className="relative bg-card overflow-hidden rounded-[2.5rem] border border-border shadow-2xl"
      >
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-gradient-to-bl from-primary/20 via-accent/10 to-transparent rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-gradient-to-tr from-accent/20 to-transparent rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3 pointer-events-none" />
        <div className="relative z-10 px-8 py-20 md:py-28 flex flex-col items-center text-center">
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
            transition={{
              delay: 0.1,
            }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-3xl leading-tight"
          >
            {'Ready to transform your '}
            <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Campus Wellness?
            </span>
          </motion.h2>
          <motion.p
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
              delay: 0.2,
            }}
            className="text-xl text-muted-foreground mb-10 max-w-2xl"
          >
            Join forward-thinking institutions that trust Panhacare to support their students, faculty, and
            administrative staff. Let's build a resilient campus together.
          </motion.p>
          <motion.div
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
              delay: 0.3,
            }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link
              to="mailto:partnerships@panhacare.com?subject=Inquiry: Panhacare Campus Solution"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-primary/25 text-lg"
            >
              {'Contact Partnerships '}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground font-semibold px-8 py-4 rounded-full hover:bg-secondary/80 transition-all duration-300 transform hover:scale-105 shadow-md text-lg"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
function FaqPreview() {
  const questions = faqCategories[0].questions.slice(0, 4)
  return (
    <div className="flex flex-col items-center py-12">
      <h2 className="mb-8 max-sm:text-2xl text-3xl font-bold text-zinc-800 w-[90%] xl:w-[1000px] text-center">
        Frequently Asked Questions
      </h2>
      <div className="flex flex-col items-center mb-8 w-[90%] xl:w-[1000px]">
        <Accordion
          type="single"
          collapsible
          className="w-full flex flex-col gap-1 mb-8"
          defaultValue="item-0"
        >
          {questions.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="px-0 sm:px-2">
              <AccordionTrigger className="text-left font-semibold text-sm sm:text-base hover:no-underline py-3 text-zinc-800">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-muted-foreground sm:text-base pt-1 pb-3 leading-relaxed px-1">
                <p>{item.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <Link
          to="/faq"
          className="inline-flex items-center justify-center bg-primary text-primary-foreground font-medium px-8 py-3 rounded-full hover:bg-primary/90 transition-all hover:scale-105 shadow-md mt-4"
        >
          Visit Help Center
        </Link>
      </div>
    </div>
  )
}
export default function BusinessOfferingsPage() {
  const mode = useSearchParams()[0].get('mode')
  const isCampusMode = mode === 'college' || mode === 'campuses'
  return (
    <main className="flex min-h-screen flex-col w-full bg-background">
      {isCampusMode ? (
        <>
          <ImpactStats />
          <CampusOfferings />
          <CampusSteps />
        </>
      ) : (
        <>
          <EmployerHero />
          <OfferingsGrid />
          <HowItWorks />
        </>
      )}
      <div className="py-12 bg-muted/10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">Trusted by Thousands</h2>
        </div>
        <VideoStories />
      </div>
      <FaqPreview />
      {isCampusMode ? <CampusCta /> : <EmployerCta />}
    </main>
  )
}
