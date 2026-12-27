import { Award, Bell, BookOpen, Brain, Heart, MessageSquare, ShieldCheck, Users } from 'lucide-react'
import { DemoRequestForm } from '@/components/organizations/DemoRequestForm'
import { FeatureGrid } from '@/components/organizations/FeatureGrid'
import { OrgFaq } from '@/components/organizations/OrgFaq'
import { OrgHero } from '@/components/organizations/OrgHero'
import { OrgTestimonials } from '@/components/organizations/OrgTestimonials'
import { StickyDemoCta } from '@/components/organizations/StickyDemoCta'
import { TrustPledge } from '@/components/organizations/TrustPledge'

const features = [
  {
    title: 'Child-Safe Emotional Support',
    description:
      'Age-appropriate, developmentally sensitive support for students aged 6–18. Every interaction is moderated by trained child psychologists.',
    icon: Heart,
    colorClass: 'text-primary',
    bgClass: 'bg-primary/10',
  },
  {
    title: 'Anonymous Student Helpline',
    description:
      "Students express concerns anonymously via QR code or app. No fear of being called to the principal's office.",
    icon: ShieldCheck,
    colorClass: 'text-green-600',
    bgClass: 'bg-green-100',
  },
  {
    title: 'Bullying & Peer Conflict Support',
    description:
      'Specialized support tracks for bullying situations — for victims, bystanders, and students who bully. Evidence-based de-escalation protocols.',
    icon: MessageSquare,
    colorClass: 'text-purple-600',
    bgClass: 'bg-purple-100',
  },
  {
    title: 'Teacher Mental Health Training',
    description:
      'Certified training program for teachers to identify early signs of emotional distress, anxiety, and learning-related stress in students.',
    icon: BookOpen,
    colorClass: 'text-teal-600',
    bgClass: 'bg-teal-100',
  },
  {
    title: 'Parent Counselling Support',
    description:
      'A separate, confidential channel for parents to seek guidance on child emotional wellbeing — academic pressure, screen addiction, peer issues.',
    icon: Users,
    colorClass: 'text-orange-600',
    bgClass: 'bg-orange-100',
  },
  {
    title: 'Emergency Escalation Protocol',
    description:
      'Immediate alerts to school counsellor and management when a student signals acute distress. Clear chain of action — no response gaps.',
    icon: Bell,
    colorClass: 'text-rose-600',
    bgClass: 'bg-rose-100',
  },
  {
    title: 'Wellness Awareness Workshops',
    description:
      'Age-appropriate workshops on emotional literacy, self-expression, friendship skills, and handling academic stress — for students, teachers, and parents.',
    icon: Award,
    colorClass: 'text-[#F6CE38]',
    bgClass: 'bg-yellow-100',
  },
  {
    title: 'AI Companion for Teens',
    description:
      'A safe, supervised AI companion for older students (Class 8+) to journal, process emotions, and learn coping strategies between sessions.',
    icon: Brain,
    colorClass: 'text-indigo-600',
    bgClass: 'bg-indigo-100',
  },
]
const faqs = [
  {
    question: 'Is Panha appropriate for younger children?',
    answer:
      'Yes. Panha has age-differentiated modules. For younger children (Classes 1–5), support is activity-based and supervised. For middle school (Classes 6–8), peer support and journaling are the primary tools. For high school (Classes 9–12), full anonymous counsellor access is available.',
  },
  {
    question: 'How do parents know their child is receiving support?',
    answer:
      "Panha maintains child privacy while keeping parents informed of general wellbeing programs available at school. In cases of serious concern, our protocol includes a parent notification step (with the student's awareness). We never breach student trust without cause.",
  },
  {
    question: 'Does this replace the school counsellor?',
    answer:
      "No — Panha is designed to extend and empower your school counsellor's reach, not replace them. Panha handles early-stage support and triage, so your counsellor can focus on students who need in-depth intervention.",
  },
  {
    question: "What does the school's principal and management see?",
    answer:
      'The admin dashboard shows anonymous, aggregated data — overall wellness scores, categories of concern (academic, social, personal), and workshop participation rates. No individual student data is ever visible.',
  },
]
export default function SchoolsPage() {
  return (
    <>
      <OrgHero
        badge="Creating Safe Schools Across India"
        headline="Creating Safe Spaces for Every Student to Thrive"
        highlightWord="Safe Spaces"
        subheadline="Give your school a child-safe emotional wellness system that supports students, empowers teachers, and reassures parents — with zero stigma and full privacy."
        primaryCta={{
          label: 'Book School Consultation',
          href: '#book-demo',
        }}
        secondaryCta={{
          label: 'See How It Works',
          href: '#how-it-works',
        }}
        stats={[
          {
            value: '100+',
            label: 'Schools Onboarded',
          },
          {
            value: 'Ages 6–18',
            label: 'All age groups supported',
          },
          {
            value: 'Child-Safe',
            label: 'Certified moderation',
          },
        ]}
        dashboardTitle="School Wellbeing Dashboard"
        dashboardSubtitle="Anonymous student insights for management"
        dashboardMetrics={[
          {
            label: 'Student Wellness Score',
            value: '78%',
            color: 'bg-primary',
            percent: 78,
          },
          {
            label: 'Teacher Training Complete',
            value: '92%',
            color: 'bg-green-500',
            percent: 92,
          },
          {
            label: 'Parent Satisfaction',
            value: '95%',
            color: 'bg-[#F6CE38]',
            percent: 95,
          },
        ]}
      />
      <FeatureGrid
        sectionTitle="Everything a Modern School Needs"
        sectionSubtitle="A child-safe, parent-trusted, teacher-empowering wellness system."
        features={features}
        columns={3}
      />
      <OrgTestimonials
        sectionTitle="What School Leaders Say"
        testimonials={[
          {
            quote:
              "Bullying incidents dropped by 45% after we implemented Panha's anonymous reporting and peer mediation program. Students now trust that someone is listening.",
            name: 'Anita Desai',
            designation: 'Principal',
            org: 'Sunshine International School, Mumbai',
            rating: 5,
          },
          {
            quote:
              'Parent satisfaction scores jumped after we communicated that every student has access to emotional support. Panha gave our school a significant edge in parent trust.',
            name: 'Rajiv Mehta',
            designation: 'School Director',
            org: 'Heritage Academy, Bangalore',
            rating: 5,
          },
          {
            quote:
              "Our teachers were worried about students but didn't know how to help. Panha's training gave them the language and the tools. The change in classroom atmosphere has been remarkable.",
            name: 'Sunita Rao',
            designation: 'Vice Principal',
            org: 'Green Valley School, Hyderabad',
            rating: 5,
          },
        ]}
      />
      <TrustPledge />
      <OrgFaq sectionTitle="School Wellness FAQs" faqs={faqs} />
      <DemoRequestForm orgTypeDefault="School" ctaLabel="Book School Consultation →" />
      <StickyDemoCta />
    </>
  )
}
