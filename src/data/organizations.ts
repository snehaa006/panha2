import type { ArtName } from '@/site/art'

/** The pages for organisations. One template, `src/pages/OrganizationPage.tsx`, renders them all. */

interface Copy {
  title: string
  text?: string
}
interface Figure {
  value: string
  label: string
}
interface Point {
  title: string
  text: string
  points?: string[]
}
export interface Testimonial {
  quote: string
  name: string
  designation: string
  org: string
  rating: number
}
export interface PriceTier {
  name: string
  price: string
  priceNote?: string
  description: string
  features: string[]
  cta: string
  highlighted?: boolean
}
interface Segment {
  art: ArtName
  title: string
  text: string
  href: string
  badge?: string
}

export interface OrganizationCopy {
  art: ArtName
  badge: string
  title: string
  lead: string
  primary: { label: string; href: string }
  secondary: { label: string; href: string }
  stats: Figure[]
  dashboard: { title: string; text: string; metrics: (Figure & { percent: number })[] }
  form: { type: string; cta: string }
  /** Sections below appear on the pages that have them, in this order. */
  segments?: Copy & { cta: string; items: Segment[] }
  reasons?: Copy & { items: Point[] }
  mandate?: Copy & { warning: string; cta: string }
  compare?: Copy & { columns: string[]; rows: string[][] }
  problem?: { items: Figure[]; text?: string; closing?: string }
  figures?: Figure[]
  features?: Copy & { items: Point[] }
  steps?: Copy & { items: Point[] }
  agreement?: Copy & { primary: string; secondary: string }
  models?: Copy & { items: Point[] }
  testimonials?: Copy & { items: Testimonial[] }
  pricing?: Copy & { tiers: PriceTier[] }
  faq?: Copy & { items: { q: string; a: string }[] }
}

const companyTiers: PriceTier[] = [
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

const partnerQuotes: Testimonial[] = [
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

export const organizationsOverview: OrganizationCopy = {
  art: 'office',
  badge: 'Trusted by 500+ Organizations across India',
  title: "India's Most Trusted Wellness Platform for Organizations",
  lead: "Whether you run a startup, a school, a coaching institute, or a government body — Panha's AI + Human emotional wellness platform adapts to your exact needs.",
  primary: {
    label: 'Book a Free Demo',
    href: '#book-demo',
  },
  secondary: {
    label: 'View All Solutions',
    href: '#solutions',
  },
  stats: [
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
  ],
  dashboard: {
    title: 'Wellness Dashboard',
    text: 'Real-time organizational insights',
    metrics: [
      {
        label: 'Employee Engagement',
        value: '87%',
        percent: 87,
      },
      {
        label: 'Burnout Reduction',
        value: '62%',
        percent: 62,
      },
      {
        label: 'Session Completion',
        value: '94%',
        percent: 94,
      },
    ],
  },
  form: {
    type: 'Corporate / Startup',
    cta: 'Book Free Organizational Demo →',
  },
  segments: {
    title: 'Find Your Organization Type',
    text: 'Each solution is tailored to the specific needs, regulations, and culture of your organization.',
    cta: 'Explore Solution',
    items: [
      {
        art: 'office',
        title: 'Corporates & Startups',
        text: 'Employee mental wellness, EAP, burnout prevention, HR analytics dashboard.',
        href: '/for-organizations/corporates',
        badge: 'Most Popular',
      },
      {
        art: 'campus',
        title: 'Colleges & Universities',
        text: 'Anonymous student support, campus buddy, UGC compliance, MoU-ready.',
        href: '/for-organizations/colleges',
      },
      {
        art: 'desk',
        title: 'Coaching Institutes',
        text: 'Government compliance, crisis protocol, QR posters, inspection documentation.',
        href: '/for-organizations/coaching',
        badge: 'Highest Demand',
      },
      {
        art: 'school',
        title: 'Schools',
        text: 'Child-safe support, bullying prevention, teacher training, parent counselling.',
        href: '/for-organizations/schools',
      },
      {
        art: 'tea',
        title: 'NGOs',
        text: 'Community wellbeing, volunteer support, trauma counselling, impact reports.',
        href: '/for-organizations/ngos',
      },
      {
        art: 'government',
        title: 'Government',
        text: 'Citizen support, state-scale deployment, DPDP compliant, NMHP aligned.',
        href: '/for-organizations/government',
      },
      {
        art: 'kites',
        title: 'Partner With Panha',
        text: 'Referral partnerships, integrations, technology licensing, CSR collaborations.',
        href: '/for-organizations/partners',
      },
    ],
  },
  reasons: {
    title: 'Why Organizations Choose Panha',
    items: [
      {
        title: '100% Anonymous',
        text: "The only platform where employees and students actually use mental health support — because they trust it's private.",
      },
      {
        title: 'AI + Human',
        text: 'AI for instant, 24×7 emotional first-aid. Human experts for depth. Together, they cover every moment of need.',
      },
      {
        title: 'Measurable ROI',
        text: 'HR and admin dashboards show real utilization data, wellness trends, and impact metrics — not just feel-good reports.',
      },
    ],
  },
}

/** By the last part of the address: `/for-organizations/colleges`. */
export const organizationPages: Record<string, OrganizationCopy> = {
  corporates: {
    art: 'office',
    badge: 'Trusted by 500+ Companies across India',
    title: "India's Most Trusted Mental Wellness Platform for Enterprises",
    lead: 'Reduce burnout, boost productivity, and build a culture of psychological safety — with AI + Human support that employees actually use.',
    primary: {
      label: 'Book a Free Demo',
      href: '#book-demo',
    },
    secondary: {
      label: 'See How It Works',
      href: '#how-it-works',
    },
    stats: [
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
    ],
    dashboard: {
      title: 'HR Wellness Dashboard',
      text: 'Live organizational insights',
      metrics: [
        {
          label: 'Employee Engagement',
          value: '87%',
          percent: 87,
        },
        {
          label: 'Burnout Risk Reduction',
          value: '62%',
          percent: 62,
        },
        {
          label: 'Session Completion Rate',
          value: '94%',
          percent: 94,
        },
      ],
    },
    figures: [
      {
        value: '500+',
        label: 'Companies Partnered',
      },
      {
        value: '50,000+',
        label: 'Employees Supported',
      },
      {
        value: '4.8★',
        label: 'Platform Rating',
      },
      {
        value: '68%',
        label: 'Avg. Utilization Rate',
      },
    ],
    features: {
      title: 'Everything Your Employees Need to Thrive',
      text: 'A complete mental wellness ecosystem — not just an app, but a system that works.',
      items: [
        {
          title: 'Employee Assistance Program (EAP)',
          text: '24×7 access to RCI-licensed psychologists, counsellors and psychiatrists. Confidential, zero-paperwork, immediate support.',
        },
        {
          title: 'AI Companion — Saya',
          text: "Panha's empathetic AI companion available 24×7 for instant emotional first-aid, mood check-ins, and guided journaling.",
        },
        {
          title: 'Anonymous Buddy Support',
          text: 'Trained peer supporters who listen without judgment. Employees talk openly because they stay completely anonymous.',
        },
        {
          title: 'HR & Admin Dashboard',
          text: 'Real-time, anonymized insights — mood trends, stress heatmaps, department-level risk alerts, usage analytics, and export-ready reports.',
        },
        {
          title: 'Workshops & Webinars',
          text: 'Expert-led live and recorded sessions on burnout prevention, stress management, mindfulness, leadership wellness, and resilience.',
        },
        {
          title: 'Burnout & Risk Detection',
          text: "Proactive AI-driven alerts when an employee's patterns suggest high burnout risk — enabling early intervention before crisis.",
        },
        {
          title: 'Peer Support Groups',
          text: 'Anonymous, moderated group sessions where employees with similar challenges support each other in a safe, structured environment.',
        },
        {
          title: 'Manager Mental Health Training',
          text: 'Upskill your managers to recognize early signs of stress and burnout, and hold compassionate, effective conversations.',
        },
        {
          title: 'Emergency Escalation Protocol',
          text: 'Crisis support with immediate escalation to trained professionals. Zero delays when someone needs urgent help.',
        },
      ],
    },
    testimonials: {
      title: 'What Our Partners Say',
      items: partnerQuotes,
    },
    pricing: {
      title: 'Simple, Transparent Pricing',
      text: 'No hidden fees. Start with a free pilot. Scale as you grow.',
      tiers: companyTiers,
    },
    faq: {
      title: 'Corporate Wellness FAQs',
      items: [
        {
          q: 'How is employee data kept private from HR and management?',
          a: "HR sees only aggregated, anonymized data — like overall mood trends or session counts by department. No individual employee's sessions, chats, or identity is ever revealed. Our system is architected so that individual data is technically inaccessible to the organization.",
        },
        {
          q: 'How long does implementation take?',
          a: "Most organizations go live within 7 business days. We handle onboarding, employee communication templates, QR codes, and customized landing pages. Your IT team's involvement is minimal — no complex integrations required.",
        },
        {
          q: 'What is the minimum contract size?',
          a: 'We work with organizations of all sizes. Our Starter plan begins at 50 employees. For larger organizations, we offer custom pricing with volume discounts.',
        },
        {
          q: 'Are your therapists and psychologists certified?',
          a: 'Yes. All mental health professionals on Panha are RCI (Rehabilitation Council of India) licensed. Each professional undergoes a rigorous verification and onboarding process before being listed.',
        },
        {
          q: 'Can Panha integrate with our existing HRMS or communication tools?',
          a: 'Yes. We support integration with popular HRMS platforms, Slack, Microsoft Teams, and more via our API. Enterprise plans include dedicated integration support.',
        },
        {
          q: 'Is there a free trial available?',
          a: 'Yes. We offer a 14-day free pilot for all new organizations. No credit card required. You can experience the full platform before committing.',
        },
      ],
    },
    form: {
      type: 'Corporate / Startup',
      cta: 'Book Free Demo →',
    },
    problem: {
      items: [
        {
          value: '1 in 5',
          label: 'Indian employees experience burnout annually',
        },
        {
          value: '₹1.96L Cr',
          label: 'Lost productivity due to mental health in India each year',
        },
        {
          value: 'Only 12%',
          label: 'Employees use traditional EAPs due to fear of stigma',
        },
      ],
      text: "Traditional EAPs fail because they aren't anonymous, aren't accessible, and aren't engaging.",
      closing: 'Panha fixes all three — with AI + Human support that works.',
    },
    steps: {
      title: 'Get Started in 3 Simple Steps',
      text: 'From first call to full deployment — we handle everything.',
      items: [
        {
          title: 'Book a Demo',
          text: 'Our partnerships team gives you a 30-minute live walkthrough and builds a custom plan for your organization.',
        },
        {
          title: 'Launch in 7 Days',
          text: 'We handle all onboarding — employee invites, QR codes, communication templates. Zero IT burden.',
        },
        {
          title: 'Measure & Scale',
          text: 'Track utilization, mood trends, and ROI from your HR dashboard. Scale up as your workforce grows.',
        },
      ],
    },
  },
  colleges: {
    art: 'campus',
    badge: 'Supporting 200+ Campuses Across India',
    title: 'Supporting Student Mental Health at Scale',
    lead: 'Give every student access to anonymous, professional, and peer support — without the stigma, without the waitlists, and without breaking your budget.',
    primary: {
      label: 'Book Campus Demo',
      href: '#book-demo',
    },
    secondary: {
      label: 'Download MoU Template',
      href: '#book-demo',
    },
    stats: [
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
    ],
    dashboard: {
      title: 'Campus Welfare Dashboard',
      text: 'Aggregated student insights',
      metrics: [
        {
          label: 'Student Utilization',
          value: '72%',
          percent: 72,
        },
        {
          label: 'Crisis Early Detection',
          value: '89%',
          percent: 89,
        },
        {
          label: 'Counsellor Satisfaction',
          value: '96%',
          percent: 96,
        },
      ],
    },
    figures: [
      {
        value: '200+',
        label: 'Campuses Partnered',
      },
      {
        value: '1,20,000+',
        label: 'Students Supported',
      },
      {
        value: '72%',
        label: 'Avg. Utilization Rate',
      },
      {
        value: '24×7',
        label: 'Support Available',
      },
    ],
    features: {
      title: 'Everything a Campus Needs for Student Mental Wellness',
      text: 'From anonymous peer support to professional counselling to compliance documentation — all in one platform.',
      items: [
        {
          title: 'Anonymous Student Support',
          text: 'Students share their struggles without fear of judgment or identity reveal. Anonymity drives 5x higher engagement than traditional counselling.',
        },
        {
          title: 'Campus Buddy Program',
          text: 'Train student volunteers as certified peer supporters. Panha provides training, platform access, and supervision by licensed counsellors.',
        },
        {
          title: 'Professional Counsellor Access',
          text: 'RCI-licensed psychologists available for 1-on-1 sessions via chat, audio, or video. Students book privately — no shared waiting room.',
        },
        {
          title: 'AI Companion — Saya',
          text: 'Students get instant emotional first-aid, journaling prompts, and coping strategies anytime — especially during late-night exam stress.',
        },
        {
          title: 'Campus Admin Dashboard',
          text: 'The student welfare department sees aggregated, anonymized trends — academic stress peaks, high-risk signals, hostel wellbeing heatmaps.',
        },
        {
          title: 'Emergency Escalation',
          text: 'When a student signals crisis, trained professionals are immediately alerted. Our protocol ensures no student is left without urgent support.',
        },
        {
          title: 'Career & Academic Stress Support',
          text: 'Specialized sessions for placement anxiety, exam pressure, hostel homesickness, relationship issues, and career confusion.',
        },
        {
          title: 'Awareness Programs',
          text: 'Expert-led workshops on mental health first aid, de-stigmatization, and how to support a friend in crisis — for students and faculty.',
        },
        {
          title: 'Student Ambassador Program',
          text: 'Build a cohort of mental health champions on campus who spread awareness and normalize help-seeking among peers.',
        },
      ],
    },
    testimonials: {
      title: 'What Campus Leaders Say',
      items: [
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
      ],
    },
    faq: {
      title: 'Campus Wellness FAQs',
      items: [
        {
          q: 'Can we keep student identity completely anonymous even from our administration?',
          a: 'Absolutely. The system is designed so that individual student sessions and chats are technically inaccessible to the institution. Administrators only see aggregated, anonymized insights like average mood scores by hostel block or exam stress peaks by department.',
        },
        {
          q: 'Does Panha help us meet UGC mental health guidelines?',
          a: "Yes. Panha's campus implementation directly addresses UGC's mandatory counselling requirements — including professional counsellor availability, student welfare infrastructure, and crisis escalation protocols. We provide documentation to support your compliance.",
        },
        {
          q: 'What happens during a mental health emergency on campus?',
          a: 'Our platform has a 24×7 crisis escalation protocol. When a student signals distress, a trained counsellor is immediately alerted and reaches out. For life-threatening situations, we coordinate with your campus emergency contacts and, if needed, emergency services.',
        },
        {
          q: 'How do students access the platform?',
          a: 'Students access Panha via a custom link or QR code — no app download required for the initial interaction. They can also download the Panha app from Google Play. Onboarding takes under 2 minutes with zero personal data required to begin.',
        },
        {
          q: 'Can we sign an MoU with Panha?',
          a: "Yes. All institutional partnerships are formalized through a Memorandum of Understanding (MoU). We can customize the MoU to match your institution's requirements and provide a copy to your governing body or NAAC accreditation committee.",
        },
        {
          q: 'How many students can the platform support?',
          a: 'Panha scales from 200 to 100,000+ students. We currently support institutions ranging from 500-seat colleges to multi-campus universities across India.',
        },
      ],
    },
    form: {
      type: 'College / University',
      cta: 'Request Campus Demo →',
    },
    problem: {
      items: [
        {
          value: '1 in 3',
          label: 'Indian college students experience depression, anxiety, or both',
        },
        {
          value: '75%',
          label: 'Never seek help due to stigma and fear of identity reveal',
        },
        {
          value: 'Only 1',
          label: 'Counsellor for every 1,000+ students in most Indian colleges',
        },
      ],
    },
    agreement: {
      title: 'Ready to Sign an MoU?',
      text: 'We provide a formal Memorandum of Understanding that satisfies UGC, NAAC, and institutional governance requirements. Download our standard template or get a customized one.',
      primary: 'Request MoU Template',
      secondary: 'Schedule Campus Demo',
    },
  },
  coaching: {
    art: 'desk',
    badge: "India's #1 Mental Wellness Platform for Coaching Institutes",
    title: 'Built to Help Coaching Institutes Meet Student Mental Wellness Requirements.',
    lead: "Stay compliant with government mandates. Prevent student burnout. Pass inspections. Save lives — with a system designed specifically for India's coaching ecosystem.",
    primary: {
      label: 'Get Compliant — Book Demo',
      href: '#book-demo',
    },
    secondary: {
      label: 'Download Compliance Checklist',
      href: '#book-demo',
    },
    stats: [
      {
        value: '300+',
        label: 'Coaching institutes',
      },
      {
        value: '7 days',
        label: 'To full compliance',
      },
      {
        value: 'NCPCR',
        label: 'Guidelines aligned',
      },
    ],
    dashboard: {
      title: 'Institute Compliance Dashboard',
      text: 'Inspection-ready at any time',
      metrics: [
        {
          label: 'Compliance Score',
          value: '100%',
          percent: 100,
        },
        {
          label: 'Student Utilization',
          value: '69%',
          percent: 69,
        },
        {
          label: 'Crisis Response Rate',
          value: '98%',
          percent: 98,
        },
      ],
    },
    figures: [
      {
        value: '300+',
        label: 'Coaching Institutes',
      },
      {
        value: '2,00,000+',
        label: 'Students Supported',
      },
      {
        value: '7 days',
        label: 'To Full Compliance',
      },
      {
        value: '98%',
        label: 'Crisis Response Rate',
      },
    ],
    features: {
      title: 'Everything Your Institute Needs',
      text: 'Compliance. Care. Crisis Prevention. All in one platform.',
      items: [
        {
          title: 'Counsellor Access System',
          text: 'Licensed psychologists available for student sessions within 24 hours. Panha provides the infrastructure — you provide the environment.',
        },
        {
          title: 'Government Compliance Documentation',
          text: 'Inspection-ready reports, certificates, and documentation that demonstrate your compliance with NCPCR and state education department mental health mandates.',
        },
        {
          title: 'Anonymous Student Helpline',
          text: 'Students reach out anonymously — no fear of being identified. Proven to drive 5x higher utilization than traditional complaint boxes or open-door policies.',
        },
        {
          title: 'QR Code Posters & Awareness',
          text: 'Printed and digital QR codes for classrooms, canteens, hostels, and washrooms. Students scan to access support in seconds — no app download needed.',
        },
        {
          title: 'Faculty & Staff Training',
          text: 'Online training modules for faculty to recognize early mental health warning signs, hold supportive conversations, and escalate appropriately.',
        },
        {
          title: 'Suicide Prevention Protocol',
          text: 'A clinical-grade, immediate-response protocol when a student signals suicidal ideation. Aligns with IASP and WHO guidelines for educational institutions.',
        },
        {
          title: 'AI Companion — Saya',
          text: '24×7 AI emotional support for students during night hours, exam weeks, and weekends when counsellors are unavailable.',
        },
        {
          title: 'Parent Support & Communication',
          text: 'Anonymous parent helpline for concerned families. Parents can flag concerns without directly confronting students — triggering a professional check-in.',
        },
        {
          title: 'Admin Dashboard & Reports',
          text: 'Director-level dashboard showing usage, intervention stats, and risk trends. Export PDF reports for inspection, NCPCR submissions, or board reviews.',
        },
      ],
    },
    testimonials: {
      title: 'What Institute Directors Say',
      items: [
        {
          quote:
            'Our institute had two government inspections after implementing Panha. Both times, the inspectors were impressed with our documentation and protocol. We passed without any issues.',
          name: 'Vikram Joshi',
          designation: 'Director',
          org: 'Lakshya IIT-JEE Academy, Kota',
          rating: 5,
        },
        {
          quote:
            "When a student at our centre was showing signs of severe depression during final mock tests, Panha's crisis protocol kicked in within 15 minutes. It potentially saved a life.",
          name: 'Meena Agarwal',
          designation: 'Academic Head',
          org: 'Bright Future Coaching, Delhi',
          rating: 5,
        },
        {
          quote:
            "The QR code posters alone increased student support-seeking 8x. Kids wouldn't go to a counsellor's office. But they'd scan a poster at 2 AM when they were breaking down.",
          name: 'Rohit Sinha',
          designation: 'Founder',
          org: 'Apex Learners Institute, Patna',
          rating: 5,
        },
      ],
    },
    pricing: {
      title: 'Coaching Institute Plans',
      text: 'Built for institute economics. Start compliant. Scale with your growth.',
      tiers: [
        {
          name: 'Basic Compliance',
          price: '₹999',
          priceNote: 'per month',
          description: 'Minimum viable compliance setup for small institutes.',
          features: [
            'Up to 200 students',
            'Anonymous helpline',
            'QR Code posters (digital)',
            'Compliance certificate',
            'Monthly report PDF',
            'Emergency escalation',
          ],
          cta: 'Get Compliant',
        },
        {
          name: 'Standard',
          price: '₹2,499',
          priceNote: 'per month',
          description: 'Full compliance + active student wellness support.',
          features: [
            'Up to 800 students',
            'All Basic features',
            'Counsellor sessions (10/month)',
            'AI Companion 24×7',
            'Faculty training modules',
            'Parent helpline',
            'Quarterly inspection report',
          ],
          cta: 'Book Demo',
          highlighted: true,
        },
        {
          name: 'Premium Institute',
          price: '₹4,999',
          priceNote: 'per month',
          description: 'For large coaching institutes with hostels and multiple batches.',
          features: [
            'Up to 3,000 students',
            'All Standard features',
            'Unlimited counsellor sessions',
            'On-site awareness workshop',
            'Parent app access',
            'Weekly risk dashboard',
            'Dedicated account manager',
            'Custom MoU & certificates',
          ],
          cta: 'Book Demo',
        },
        {
          name: 'Chain / Multi-Centre',
          price: 'Custom',
          description: 'For coaching chains with multiple centres across cities.',
          features: [
            'Unlimited students',
            'All Premium features',
            'Multi-location dashboard',
            'City-wise analytics',
            'On-site visits',
            'White-label option',
            'Priority support line',
          ],
          cta: 'Talk to Sales',
        },
      ],
    },
    faq: {
      title: 'Coaching Institute FAQs',
      items: [
        {
          q: 'Is mental health support mandatory for coaching institutes in India?',
          a: 'Yes. Following the NCPCR guidelines and various state government orders (especially post high-profile student suicide cases), coaching institutes — particularly those in Kota, Delhi, and other education hubs — are required to have a formal mental health support system, anonymous helpline, trained counsellors, and documented crisis protocols. Non-compliance can result in inspection failure or closure notices.',
        },
        {
          q: 'What documentation does Panha provide for government inspections?',
          a: "Panha provides: (1) Compliance Certificate with your institute's name and partnership date, (2) Monthly usage reports showing counsellor access and student engagement, (3) Crisis protocol documentation, (4) Faculty training completion certificates, (5) Copies of the anonymized student interaction logs as required. All documents are inspection-ready and can be exported as PDFs from your admin dashboard.",
        },
        {
          q: 'We are in Kota. Can Panha specifically help with the student pressure issues there?',
          a: 'Absolutely. Panha has specific expertise in high-pressure coaching environments. Our crisis protocol, AI companion for late-night anxiety, and peer buddy system are specifically designed for the Kota-type environment where students are far from home and under extreme academic pressure.',
        },
        {
          q: 'How quickly can we get compliant?',
          a: 'Most institutes are fully compliant within 7 days of signing. We deploy your QR codes, set up the admin dashboard, train your faculty liaison, and provide all documentation within one week.',
        },
        {
          q: 'Do parents know their child is using Panha?',
          a: "Panha is anonymous — students don't need to share their identity to access support. Parents can separately access the parent helpline to flag concerns. We do not share student usage data with parents, maintaining the trust required for students to open up.",
        },
      ],
    },
    form: {
      type: 'Coaching Institute',
      cta: 'Get Compliant — Book Demo →',
    },
    mandate: {
      title: 'Government Mandate: Coaching Institutes MUST Have a Mental Health System',
      text: 'NCPCR guidelines and state government orders now require all registered coaching institutes to have an anonymous student helpline, licensed counsellor access, faculty training, and a documented suicide prevention protocol.',
      warning: 'Non-compliance = inspection failure.',
      cta: 'Get Compliant in 7 Days →',
    },
    compare: {
      title: 'What the Government Requires vs. What Panha Delivers',
      columns: ['Compliance Requirement', 'With Panha', 'Without Panha'],
      rows: [
        [
          'Licensed Counsellor Availability',
          'RCI licensed psychologists on-demand',
          'Requires costly in-house hire',
        ],
        ['Anonymous Student Helpline', 'Built into platform', 'Manual, non-anonymous processes'],
        ['Faculty Training on Mental Health', 'Online modules + certificates', 'Expensive offline workshops'],
        ['Suicide Prevention Protocol', 'Clinical-grade, immediate response', 'Often missing or informal'],
        ['Inspection-Ready Documentation', 'PDF reports on demand', 'Manual record-keeping'],
        ['Parent Communication System', 'Anonymous parent helpline', 'No structured mechanism'],
      ],
    },
  },
  schools: {
    art: 'school',
    badge: 'Creating Safe Schools Across India',
    title: 'Creating Safe Spaces for Every Student to Thrive',
    lead: 'Give your school a child-safe emotional wellness system that supports students, empowers teachers, and reassures parents — with zero stigma and full privacy.',
    primary: {
      label: 'Book School Consultation',
      href: '#book-demo',
    },
    secondary: {
      label: 'See How It Works',
      href: '#how-it-works',
    },
    stats: [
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
    ],
    dashboard: {
      title: 'School Wellbeing Dashboard',
      text: 'Anonymous student insights for management',
      metrics: [
        {
          label: 'Student Wellness Score',
          value: '78%',
          percent: 78,
        },
        {
          label: 'Teacher Training Complete',
          value: '92%',
          percent: 92,
        },
        {
          label: 'Parent Satisfaction',
          value: '95%',
          percent: 95,
        },
      ],
    },
    features: {
      title: 'Everything a Modern School Needs',
      text: 'A child-safe, parent-trusted, teacher-empowering wellness system.',
      items: [
        {
          title: 'Child-Safe Emotional Support',
          text: 'Age-appropriate, developmentally sensitive support for students aged 6–18. Every interaction is moderated by trained child psychologists.',
        },
        {
          title: 'Anonymous Student Helpline',
          text: "Students express concerns anonymously via QR code or app. No fear of being called to the principal's office.",
        },
        {
          title: 'Bullying & Peer Conflict Support',
          text: 'Specialized support tracks for bullying situations — for victims, bystanders, and students who bully. Evidence-based de-escalation protocols.',
        },
        {
          title: 'Teacher Mental Health Training',
          text: 'Certified training program for teachers to identify early signs of emotional distress, anxiety, and learning-related stress in students.',
        },
        {
          title: 'Parent Counselling Support',
          text: 'A separate, confidential channel for parents to seek guidance on child emotional wellbeing — academic pressure, screen addiction, peer issues.',
        },
        {
          title: 'Emergency Escalation Protocol',
          text: 'Immediate alerts to school counsellor and management when a student signals acute distress. Clear chain of action — no response gaps.',
        },
        {
          title: 'Wellness Awareness Workshops',
          text: 'Age-appropriate workshops on emotional literacy, self-expression, friendship skills, and handling academic stress — for students, teachers, and parents.',
        },
        {
          title: 'AI Companion for Teens',
          text: 'A safe, supervised AI companion for older students (Class 8+) to journal, process emotions, and learn coping strategies between sessions.',
        },
      ],
    },
    testimonials: {
      title: 'What School Leaders Say',
      items: [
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
      ],
    },
    faq: {
      title: 'School Wellness FAQs',
      items: [
        {
          q: 'Is Panha appropriate for younger children?',
          a: 'Yes. Panha has age-differentiated modules. For younger children (Classes 1–5), support is activity-based and supervised. For middle school (Classes 6–8), peer support and journaling are the primary tools. For high school (Classes 9–12), full anonymous counsellor access is available.',
        },
        {
          q: 'How do parents know their child is receiving support?',
          a: "Panha maintains child privacy while keeping parents informed of general wellbeing programs available at school. In cases of serious concern, our protocol includes a parent notification step (with the student's awareness). We never breach student trust without cause.",
        },
        {
          q: 'Does this replace the school counsellor?',
          a: "No — Panha is designed to extend and empower your school counsellor's reach, not replace them. Panha handles early-stage support and triage, so your counsellor can focus on students who need in-depth intervention.",
        },
        {
          q: "What does the school's principal and management see?",
          a: 'The admin dashboard shows anonymous, aggregated data — overall wellness scores, categories of concern (academic, social, personal), and workshop participation rates. No individual student data is ever visible.',
        },
      ],
    },
    form: {
      type: 'School',
      cta: 'Book School Consultation →',
    },
  },
  ngos: {
    art: 'tea',
    badge: 'Social Impact Mental Health Platform',
    title: 'Bringing Mental Wellness to Every Community',
    lead: "Support the communities you serve — and the volunteers who make your mission possible — with India's most accessible and impactful mental wellness platform.",
    primary: {
      label: 'Partner With Panha',
      href: '#book-demo',
    },
    secondary: {
      label: 'Learn About NGO Pricing',
      href: '#book-demo',
    },
    stats: [
      {
        value: 'NGO',
        label: 'Discounted pricing available',
      },
      {
        value: '60%',
        label: 'Off standard pricing for NGOs',
      },
      {
        value: 'CSR',
        label: 'Partnership ready',
      },
    ],
    dashboard: {
      title: 'Community Impact Dashboard',
      text: 'Measuring real wellbeing outcomes',
      metrics: [
        {
          label: 'Community Reach',
          value: '82%',
          percent: 82,
        },
        {
          label: 'Volunteer Retention',
          value: '78%',
          percent: 78,
        },
        {
          label: 'Wellbeing Score Lift',
          value: '65%',
          percent: 65,
        },
      ],
    },
    features: {
      title: 'Built for Social Impact Organizations',
      text: 'Flexible, ethical, and accessible — designed to scale with your community mission.',
      items: [
        {
          title: 'Community Wellbeing Programs',
          text: 'Structured mental wellness programs for the communities your NGO serves — trauma support, grief counselling, and group healing circles.',
        },
        {
          title: 'Volunteer Mental Health Support',
          text: 'Frontline volunteers experience vicarious trauma and burnout. Panha provides confidential support specifically for your volunteer workforce.',
        },
        {
          title: 'Trauma-Informed Counselling',
          text: 'Specialized sessions for survivors of trauma, violence, displacement, or loss — delivered by trauma-certified psychologists on the Panha platform.',
        },
        {
          title: 'Large-Scale Awareness Campaigns',
          text: 'Co-branded mental health awareness campaigns for your community — digital, on-ground, and WhatsApp-based. We handle content, your team handles distribution.',
        },
        {
          title: 'Impact Reports & Analytics',
          text: 'Anonymized impact data for your donor reports, CSR partnerships, and grant applications — showing real numbers on community wellbeing improvements.',
        },
        {
          title: 'Grant Partnership Support',
          text: 'Panha helps NGOs access mental health grants by providing documentation, impact evidence, and co-application support for relevant government schemes.',
        },
        {
          title: 'Anonymous Community Helpline',
          text: 'A dedicated helpline for your community members — accessible via QR code, WhatsApp, or web. No registration, no identity disclosure required.',
        },
        {
          title: 'Safe & Ethical Practice',
          text: 'Every Panha intervention follows WHO and IASP-aligned ethical guidelines for community mental health — protecting vulnerable populations first.',
        },
      ],
    },
    testimonials: {
      title: 'NGO Partner Stories',
      items: [
        {
          quote:
            "Our volunteers were burning out faster than we could train new ones. Panha's confidential volunteer support program turned that around — we saw a 40% improvement in volunteer retention in 6 months.",
          name: 'Sunita Iyer',
          designation: 'Executive Director',
          org: 'Umeed Foundation, Mumbai',
          rating: 5,
        },
        {
          quote:
            "The anonymized impact reports Panha generates are exactly what our CSR partners and grant bodies ask for. It's transformed how we demonstrate our mental wellness program's effectiveness.",
          name: 'Rajeev Bose',
          designation: 'Programs Head',
          org: 'Prayas NGO, Kolkata',
          rating: 5,
        },
        {
          quote:
            "We serve trafficking survivors. Panha's trauma-informed approach and their clinical team's sensitivity made this the only platform we trusted to work with our community.",
          name: 'Dr. Asha Pillai',
          designation: 'Clinical Director',
          org: 'Shakti Welfare Trust, Chennai',
          rating: 5,
        },
      ],
    },
    faq: {
      title: 'NGO Partnership FAQs',
      items: [
        {
          q: 'Does Panha have special pricing for NGOs?',
          a: 'Yes. We offer a significantly discounted NGO pricing tier. For registered NGOs (with valid 12A/80G certification), we reduce standard pricing by up to 60%. Contact us to discuss your specific situation.',
        },
        {
          q: 'Can Panha support communities that have limited smartphone access?',
          a: 'Yes. Our platform works on basic smartphones via a web app (no app download required). For communities with very limited connectivity, we offer WhatsApp-based support integration and offline community health worker training.',
        },
        {
          q: 'Can we use Panha data in our donor reports?',
          a: 'Yes. The admin dashboard provides anonymized, aggregated impact reports that can be exported and shared with donors and grant bodies — showing sessions conducted, wellness score improvements, and volunteer utilization.',
        },
      ],
    },
    form: {
      type: 'NGO',
      cta: 'Request NGO Partnership →',
    },
  },
  government: {
    art: 'government',
    badge: 'DPIIT Recognised | IIM Ranchi & DTU Backed',
    title: "Scaling Mental Wellness for India's Citizens",
    lead: 'Partner with Panha to deliver accessible, anonymous, and impactful mental health support at district, state, and national scale — fully compliant with DPDP and NMHP frameworks.',
    primary: {
      label: 'Request Government Partnership',
      href: '#book-demo',
    },
    secondary: {
      label: 'Download Capability Document',
      href: '#book-demo',
    },
    stats: [
      {
        value: 'DPIIT',
        label: 'Government Recognised',
      },
      {
        value: 'DPDP',
        label: 'Act 2023 Compliant',
      },
      {
        value: 'NEP 2020',
        label: 'Aligned Programs',
      },
    ],
    dashboard: {
      title: 'State-Level Wellness Dashboard',
      text: 'Aggregated district-wise insights',
      metrics: [
        {
          label: 'Citizen Reach',
          value: '76%',
          percent: 76,
        },
        {
          label: 'Program Compliance',
          value: '100%',
          percent: 100,
        },
        {
          label: 'Crisis Response Rate',
          value: '97%',
          percent: 97,
        },
      ],
    },
    features: {
      title: 'A Trusted Government Mental Health Partner',
      text: 'Scalable, compliant, and designed for public sector deployment.',
      items: [
        {
          title: 'Citizen Mental Health Access',
          text: 'A scalable, anonymous mental wellness platform accessible to citizens via web, app, QR codes, and IVRS — ensuring maximum reach across urban and semi-urban populations.',
        },
        {
          title: 'District & State Implementation',
          text: 'Centralized implementation dashboard allowing state and district administration to monitor program reach, utilization, and impact across all active geographies.',
        },
        {
          title: 'Student Wellbeing at Scale',
          text: 'Campus-wide and district-wide student mental wellness programs aligned with NEP 2020 and state education ministry directives.',
        },
        {
          title: 'Compliance & Regulation Support',
          text: 'Full documentation supporting NMHP (National Mental Health Policy) compliance — reports, protocols, and data for government audits and ministry reviews.',
        },
        {
          title: 'Analytics & Impact Reports',
          text: 'State-level dashboards showing program penetration, wellness score trends, and crisis intervention statistics — for policy decisions and CAG reporting.',
        },
        {
          title: 'Awareness Campaigns',
          text: 'Co-branded government awareness drives on mental health de-stigmatization — digital, print, and on-ground campaigns aligned with ministry communication guidelines.',
        },
        {
          title: 'Emergency Crisis Protocol',
          text: "Integration with state emergency helplines (iCall, Vandrevala, 14416). Panha's platform automatically escalates high-risk citizen interactions to appropriate authorities.",
        },
        {
          title: 'DPIIT & Government Recognized',
          text: 'Panha is DPIIT-recognized, MSME-registered, and has institutional backing from IIM Ranchi and DTU — giving governments a credible, vetted partner.',
        },
        {
          title: 'Data Sovereignty & Privacy',
          text: 'All data stored on Indian servers, compliant with DPDP Act 2023. No foreign data sharing. Full audit trail available for government review.',
        },
      ],
    },
    testimonials: {
      title: 'What Government Partners Say',
      items: [
        {
          quote:
            "Panha provided a comprehensive mental wellness solution that could be deployed across our district's schools within 3 weeks. The compliance documentation was impeccable.",
          name: 'Shri Rajesh Kumar IAS',
          designation: 'District Collector',
          org: 'Lucknow District Administration, UP',
          rating: 5,
        },
        {
          quote:
            "We needed a platform that our students could trust to be anonymous. Panha's zero-identity architecture gave us — and our student community — complete confidence.",
          name: 'Dr. Meena Sharma',
          designation: 'Director, Student Welfare',
          org: 'State Education Department, Rajasthan',
          rating: 5,
        },
        {
          quote:
            'The analytics dashboard gave our team exactly what we needed for our quarterly ministry report — actionable data with full privacy protection for citizens.',
          name: 'Arun Gupta',
          designation: 'Program Officer',
          org: 'Ministry of Health & Family Welfare (State Unit)',
          rating: 5,
        },
      ],
    },
    faq: {
      title: 'Government Partnership FAQs',
      items: [
        {
          q: "Is Panha compliant with India's data protection laws?",
          a: 'Yes. Panha is fully compliant with the Digital Personal Data Protection (DPDP) Act, 2023. All data is stored on Indian servers. We maintain full audit trails and can provide data access logs to authorized government bodies as required by law.',
        },
        {
          q: 'Can Panha scale to serve an entire state or district?',
          a: 'Yes. Our infrastructure is designed for large-scale deployment. We have experience deploying to institutions with 100,000+ users. For state-level programs, we provide dedicated implementation teams, local language support, and a custom governance dashboard.',
        },
        {
          q: 'What languages does Panha support?',
          a: 'Currently Hindi and English, with ongoing development of regional language support including Tamil, Telugu, Marathi, Bengali, and Kannada for government programs.',
        },
        {
          q: 'How does Panha help with NMHP compliance?',
          a: "Panha's platform generates reports aligned with National Mental Health Policy monitoring requirements — including coverage metrics, service utilization, trained workforce data, and crisis intervention statistics.",
        },
      ],
    },
    form: {
      type: 'Government',
      cta: 'Request Government Partnership →',
    },
  },
  partners: {
    art: 'kites',
    badge: 'Growing Partner Ecosystem',
    title: 'Grow With Panha as a Partner',
    lead: "Join India's fastest-growing mental wellness partner network. Whether you're a consultant, tech company, counsellor, or CSR team — there's a partnership model designed for you.",
    primary: {
      label: 'Become a Partner',
      href: '#book-demo',
    },
    secondary: {
      label: 'Download Partner Deck',
      href: '#book-demo',
    },
    stats: [
      {
        value: '50+',
        label: 'Active Partners',
      },
      {
        value: '20%',
        label: 'Max Referral Commission',
      },
      {
        value: '48 hrs',
        label: 'Partner Onboarding',
      },
    ],
    dashboard: {
      title: 'Partner Dashboard',
      text: 'Track referrals and earnings',
      metrics: [
        {
          label: 'Active Referrals',
          value: '87%',
          percent: 87,
        },
        {
          label: 'Commission Paid',
          value: '₹12.4L',
          percent: 75,
        },
        {
          label: 'Partner Satisfaction',
          value: '96%',
          percent: 96,
        },
      ],
    },
    faq: {
      title: 'Partnership FAQs',
      items: [
        {
          q: 'How do I become a referral partner?',
          a: "Fill in the partner inquiry form on this page. Our partnerships team will reach out within 48 hours. You'll sign a simple referral agreement and get access to your partner dashboard. There's no upfront cost or investment required.",
        },
        {
          q: 'What commission do referral partners earn?',
          a: "Referral partners earn between 10–20% of the first year's contract value for every organization they refer. The exact percentage depends on your partner tier. Multi-referral partners unlock higher tiers automatically.",
        },
        {
          q: 'Can a therapist or counsellor join the Panha platform?',
          a: 'Yes. We welcome RCI-licensed psychologists, clinical psychologists, and certified counsellors. Submit your credentials via the partner form and our clinical team will review your application within 5–7 business days.',
        },
        {
          q: 'Do you offer white-label solutions for HR tech companies?',
          a: "Yes. Enterprise technology partners can license Panha's platform in a white-label configuration — your branding, our infrastructure and clinical network. Contact us for white-label partnership details.",
        },
      ],
    },
    form: {
      type: 'Corporate / Startup',
      cta: 'Apply to Become a Partner →',
    },
    models: {
      title: 'Choose Your Partnership Model',
      items: [
        {
          title: 'Referral Partner',
          text: 'Refer organizations to Panha and earn a generous commission for every successful partnership. No upfront investment required.',
          points: [
            'Up to 20% commission per referral',
            'Dedicated partner dashboard',
            'Co-branded marketing support',
            'Quarterly payouts',
          ],
        },
        {
          title: 'Technology Integration Partner',
          text: "Integrate Panha's wellness infrastructure into your HRMS, LMS, or employee app via our partner API.",
          points: [
            'Full API access',
            'White-label option available',
            'Co-development support',
            'Revenue sharing model',
          ],
        },
        {
          title: 'Clinical Partner',
          text: "Licensed psychologists, counsellors, and psychiatrists — join Panha's professional network and serve thousands of users.",
          points: [
            'Flexible schedule',
            'Guaranteed sessions',
            'Platform-provided clients',
            'Professional liability coverage',
          ],
        },
        {
          title: 'CSR / Impact Partner',
          text: 'Corporate CSR teams and foundations — fund mental wellness programs for communities, schools, and NGOs through Panha.',
          points: [
            '80G tax benefits available',
            'Impact reports for CSR disclosure',
            'Branded program delivery',
            'Measurable community outcomes',
          ],
        },
        {
          title: 'Institutional MoU Partner',
          text: 'Sign a formal MoU with Panha for long-term strategic collaboration — co-branding, joint programs, and shared impact.',
          points: [
            'Formal MoU agreement',
            'Co-branded initiatives',
            'Joint press & media',
            'Strategic advisory access',
          ],
        },
        {
          title: 'Buddy & Peer Support Partner',
          text: 'We provide highly-trained emotional support buddies and peers to other mental health and emotional support companies to scale their care networks.',
          points: [
            'Pre-trained emotional support peers',
            'Seamless platform integration',
            'Scalable support on-demand',
            'Quality-assured interactions',
          ],
        },
      ],
    },
  },
}
