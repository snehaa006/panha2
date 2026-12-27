/** Every word on the page. Taken verbatim from the v4 file; change copy here, not in components. */
export interface Link {
  label: string
  href: string
}

export const nav: Link[] = [
  {
    label: 'Home',
    href: 'https://www.panhacare.com/',
  },
  {
    label: 'Buddies',
    href: 'https://www.panhacare.com/buddies',
  },
  {
    label: 'Therapist',
    href: 'https://www.panhacare.com/therapist',
  },
  {
    label: 'For Partners',
    href: 'https://www.panhacare.com/for-organizations',
  },
  {
    label: 'About Us',
    href: 'https://www.panhacare.com/about',
  },
]

export const download: Link = {
  label: 'Download',
  href: 'https://onelink.to/qcm5vg',
}

export const hero = {
  title: 'Talk to Someone who Understands You',
  cta: {
    label: 'Talk Now',
    href: 'https://onelink.to/qcm5vg',
  },
  thoughts: ['Ghosted', 'FOMO', 'Pressure', 'Left Out', 'Self Doubt', 'Overthinking'],
  brand: 'Panha',
  tagline: 'Your safe spot',
}

export const stats = [
  {
    label: 'Communities',
    value: '18K+',
  },
  {
    label: 'Wait Time',
    value: '< 1 Min',
  },
  {
    label: 'Verified Buddies',
    value: '45+',
  },
  {
    label: 'Average Rating',
    value: '4.5',
  },
]

export const stories = {
  title: 'See Panha in Action',
  items: [
    {
      title: 'Panha Peer Support Community – Mental Health Matters',
      quote: '"Mental health is just as important as physical health."',
      video:
        'https://res.cloudinary.com/dl259ncgd/video/upload/v1767050231/Your_Change_will_starts_from_here.Join_our_Peer_support_community_just_drop_message_in_comment_w_dkneht.mp4',
      link: {
        label: 'Watch story →',
        href: 'https://www.panhacare.com/videos/mental-health-matters',
      },
      poster: 'story1',
    },
    {
      title: 'Panha Story – Staying on Top of Mental Health',
      quote: '"What is vital to my success is staying on top of my mental health."',
      video:
        'https://res.cloudinary.com/dl259ncgd/video/upload/f_mp4,vc_h264,ac_aac,q_auto/v1767050232/WhatsApp_Video_2025-12-30_at_4.43.24_AM_huq6pr.mp4',
      link: {
        label: 'Watch story →',
        href: 'https://www.panhacare.com/videos/staying-on-top-of-mental-health',
      },
      poster: 'story2',
    },
    {
      title: 'Panha Community Review – Healing Journey With Peer Support',
      quote: '"PANHA was super helpful in my healing journey."',
      video:
        'https://res.cloudinary.com/dl259ncgd/video/upload/f_mp4,vc_h264,ac_aac,q_auto/v1767050234/WhatsApp_Video_2025-12-30_at_4.43.46_AM_euhllq.mp4',
      link: {
        label: 'Watch story →',
        href: 'https://www.panhacare.com/videos/healing-journey-peer-support',
      },
      poster: 'story3',
    },
    {
      title: 'Panha Peer Support – Finding Someone Who Listens',
      quote: '"Finding support changed everything for me."',
      video: 'https://res.cloudinary.com/dl259ncgd/video/upload/v1767050232/get_pmy1th.mp4',
      link: {
        label: 'Watch story →',
        href: 'https://www.panhacare.com/videos/finding-someone-who-listens',
      },
      poster: 'story4',
    },
    {
      title: 'Panha Emotional Support – Prioritizing Emotional Needs',
      quote: '"I learned it\'s okay to prioritize my emotional needs."',
      video:
        'https://res.cloudinary.com/dl259ncgd/video/upload/f_mp4,vc_h264,ac_aac,q_auto/v1767050234/Ky_theek_hai_ak_Relationship_chornaJab_apki_emotional_need_puri_na_ho_rahi_ho_panhacare_panha_pxjfte.mp4',
      link: {
        label: 'Watch story →',
        href: 'https://www.panhacare.com/videos/prioritizing-emotional-needs',
      },
      poster: 'story5',
    },
  ],
}

export const buddies = {
  title: 'Meet Our Buddies',
  viewAll: {
    label: 'View All',
    href: 'https://www.panhacare.com/buddies',
  },
  items: [
    {
      slug: 'priyanshi',
      name: 'Priyanshi',
      role: 'Buddy',
      status: 'Live',
      bio: 'Healing takes courage, and we all have courage, even if we have to dig a little to find it. -Tori Amos Hi, Im Priyanshi! Think of me as your sounding board and guide through the messy, overwhelming parts of life. Whether youre burnt out, navigating transitions, or just trying to figure yourself out, you get a zero-judgment space here to breathe, unpack, and heal at your own pace stress',
      alt: 'Priyanshi – Panha Trained Peer Listener Buddy',
      talk: {
        label: 'Talk Now',
        href: 'https://onelink.to/qcm5vg',
      },
      profile: {
        label: 'Profile',
        href: 'https://www.panhacare.com/priyanshi',
      },
    },
    {
      slug: 'vridhi-v',
      name: 'Vridhi V',
      role: 'Buddy',
      status: 'Live',
      bio: 'Hey there! I am Vridhi with an Msc in clinical Psychology. I provide a safe space where you dont have to have everything figured out. No judgment. No pressure. No expectations to explain your whole story all at once. You can start wherever feels easiest. Whatever youre carrying can unfold at your own pace. This is a space to be heard, understood, and met with compassion.',
      alt: 'Vridhi V – Panha Trained Peer Listener Buddy',
      talk: {
        label: 'Talk Now',
        href: 'https://onelink.to/qcm5vg',
      },
      profile: {
        label: 'Profile',
        href: 'https://www.panhacare.com/vridhi-v',
      },
    },
    {
      slug: 'rhythm',
      name: 'Rhythm',
      role: 'Buddy',
      status: 'Live',
      bio: 'I can support students dealing with relationship issues, academic stress, and loneliness. As a 9+ CGPA student, I understand academic pressure firsthand. My empathy, active listening, and ability to build healthy relationships help me provide a safe and supportive space for others.',
      alt: 'Rhythm – Panha Trained Peer Listener Buddy',
      talk: {
        label: 'Talk Now',
        href: 'https://onelink.to/qcm5vg',
      },
      profile: {
        label: 'Profile',
        href: 'https://www.panhacare.com/rhythm',
      },
    },
    {
      slug: 'kifah',
      name: 'Kifah',
      role: 'Buddy',
      status: 'Live',
      bio: 'Im Kifah, a future psychologist passionate about creating a safe space where people feel heard, understood, and supported. Through honest conversations, mental health awareness, and evidence-based insights, I hope to make psychology more approachable while encouraging growth, self-reflection, and emotional well-being one conversation at a time.',
      alt: 'Kifah – Panha Trained Peer Listener Buddy',
      talk: {
        label: 'Talk Now',
        href: 'https://onelink.to/qcm5vg',
      },
      profile: {
        label: 'Profile',
        href: 'https://www.panhacare.com/kifah',
      },
    },
    {
      slug: 'riddhi',
      name: 'Riddhi',
      role: 'Buddy',
      status: 'Live',
      bio: 'Hey! Im Riddhi and I like being there for people when life feels heavy, because I believe everyone deserves to feel safe, heard, and understood. I listen with patience and empathy, offer gentle support, and try to create a warm, calm space where people can open up without fear of judgment.',
      alt: 'Riddhi – Panha Trained Peer Listener Buddy',
      talk: {
        label: 'Talk Now',
        href: 'https://onelink.to/qcm5vg',
      },
      profile: {
        label: 'Profile',
        href: 'https://www.panhacare.com/riddhi',
      },
    },
    {
      slug: 'jahnavi',
      name: 'Jahnavi',
      role: 'Buddy',
      status: 'Live',
      bio: 'Hi! Im someone who believes everyone deserves a space to talk freely without fear of being judged. Life can feel overwhelming at times, and Im here to listen and help you with empathy, and patience. Whether youre feeling stressed, anxious, lonely, confused, or simply need someone to talk to, this is your safe space. Every conversation is confidential, respectful, and centered around you.',
      alt: 'Jahnavi – Panha Trained Peer Listener Buddy',
      talk: {
        label: 'Talk Now',
        href: 'https://onelink.to/qcm5vg',
      },
      profile: {
        label: 'Profile',
        href: 'https://www.panhacare.com/jahnavi',
      },
    },
    {
      slug: 'siya',
      name: 'Siya',
      role: 'Buddy',
      status: 'Live',
      bio: 'A safe space where you can be yourself. If anxiety, depression, overthinking, relationship struggles, academic stress, or loneliness have been weighing on you, know that you dont have to face them alone. Sometimes, all we need is someone who listens without judgment. Take your time, share as much or as little as youd like, Im here to listen, support you.',
      alt: 'Siya – Panha Trained Peer Listener Buddy',
      talk: {
        label: 'Talk Now',
        href: 'https://onelink.to/qcm5vg',
      },
      profile: {
        label: 'Profile',
        href: 'https://www.panhacare.com/siya',
      },
    },
    {
      slug: 'jagriti-kumari-jha',
      name: 'Jagriti Kumari Jha',
      role: 'Buddy',
      status: 'Live',
      bio: 'Consider this your place to gather your thoughts calmly without any judgment whatsoever I understand how draining it feels to have racing thoughts while the rest of the world is quiet around you and how stifling it can be to bear these silent pressures until you completely break down. You do not have to come here with all your thoughts polished and perfect whatever fills your head you are not alone',
      alt: 'Jagriti Kumari Jha – Panha Trained Peer Listener Buddy',
      talk: {
        label: 'Talk Now',
        href: 'https://onelink.to/qcm5vg',
      },
      profile: {
        label: 'Profile',
        href: 'https://www.panhacare.com/jagriti-kumari-jha',
      },
    },
  ],
}

export const recognition = [
  {
    small: 'LINKEDIN',
    alt: null,
    text: 'Top 10 Mental Health Startup',
  },
  {
    small: null,
    alt: 'DPIIT',
    text: null,
  },
  {
    small: null,
    alt: 'MSME',
    text: null,
  },
  {
    small: null,
    alt: null,
    text: 'UNLOX',
  },
  {
    small: null,
    alt: null,
    text: 'nasscom',
  },
  {
    small: null,
    alt: 'DTU',
    text: 'Incubated',
  },
  {
    small: null,
    alt: 'IIM Ranchi',
    text: 'VLP',
  },
]

export const media = {
  title: 'PANHA is recognised in the media',
  items: [
    {
      name: 'News18 Delhi NCR',
      summary: 'Showcased as a breakthrough student mental health startup at DTU.',
      action: 'Watch broadcast',
      href: 'https://youtu.be/zSuFZhxdnGI?si=YYMkZyDhV3sSgE27',
    },
    {
      name: 'ETV Bharat',
      summary: 'Featured for non-judgmental listening & free counseling support.',
      action: 'Read story',
      href: 'https://www.etvbharat.com/hi/state/service-first-innovation-program-at-dtu-ashish-sood-addressed-students-and-gave-many-important-advices-dls26091906070',
    },
    {
      name: 'Delhi Report',
      summary: 'Spotlight on Panha’s 24/7 anonymous emotional safe space for students.',
      action: 'Watch feature',
      href: 'https://www.youtube.com/watch?v=PPannmUEcsg',
    },
  ],
}

export const services = {
  title: 'Our Services',
  intro:
    "Panha is India's fastest peer-support network — one call away, you're not alone. Connect with a trained Buddy in under a minute or book confidential online counselling with qualified psychologists.",
  items: [
    {
      title: 'Talk to a Buddy',
      text: "Open up about what's troubling you. A trained buddy will listen and support you.",
      quote: '"It\'s okay to not be okay."',
      meta: '45 min • Peer Support',
      cta: {
        label: 'Talk Now',
        href: 'https://www.panhacare.com/buddies',
      },
      alt: 'One-on-one peer support session with a Panha Buddy',
    },
    {
      title: 'Book a Counselling Session',
      text: "Share what's on your mind. A qualified professional is here to listen and support you.",
      quote: '"It\'s okay to ask for help."',
      meta: '45 min • Qualified Professionals',
      cta: {
        label: 'Booking',
        href: 'https://www.panhacare.com/therapist',
      },
      alt: 'Online counselling session with a qualified psychologist on Panha',
    },
    {
      title: 'Anonymous chat',
      text: "You don't have to share everything. Use our anonymous chat to open up safely.",
      quote: '"Because your feelings matter."',
      meta: '24 Hours • Support Community',
      cta: {
        label: 'Join',
        href: 'https://chat.whatsapp.com/IXHPmW1Ex0cDTpn9iMljwf?mode=wwt',
      },
      alt: 'Anonymous emotional support chat on Panha',
    },
  ],
}

export const benefits = {
  title: 'Benefits Of Panha',
  items: [
    {
      title: 'Completely confidential',
      points: ['Your identity remains hidden', 'No personal data is shared', 'Secure and encrypted platform'],
      alt: 'confidential image',
    },
    {
      title: 'Free Support Groups',
      points: [
        'Chat Support Groups',
        'Toxic Relationship, Drinking Habit, Need a Listener.... these types of groups.',
      ],
      alt: 'support group image',
    },
    {
      title: 'Buddy who understands your emotions',
      points: ['Listens your story and give you constructive feedback and solution for sure.'],
      alt: 'understand emotions image',
    },
    {
      title: 'No Judgement Policy',
      points: [
        "In Panha, we don't judge a person based on the experience they had in life..",
        'No judgement Policy',
      ],
      alt: 'no judgement image',
    },
    {
      title: 'Meet with Real people, with same experience as yours',
      points: ['Call or Chat with verified Degree holders in Psychology.', 'People who share same stories'],
      alt: 'real people image',
    },
    {
      title: 'Free Weekly Skills enhancement Session',
      points: ['New Skill webinar every week'],
      alt: 'session image',
    },
  ],
}

export const reviews = {
  title: 'You are just one session away from changing your life',
  primary: {
    label: 'Talk to a buddy now',
    href: 'https://onelink.to/qcm5vg',
  },
  secondary: {
    label: 'Join a support group',
    href: 'https://chat.whatsapp.com/IXHPmW1Ex0cDTpn9iMljwf?mode=wwt',
  },
  rows: [
    [
      {
        stars: 5,
        text: 'I didn’t expect much from a free session, but it really helped me calm down.',
        name: 'Rajesh Kumar',
        date: 'Jan 15, 2026',
      },
      {
        stars: 4,
        text: 'This makes me believe in humanity and good peoples! Kudos to the entire team Panha!',
        name: 'Priya Sharma',
        date: 'Feb 20, 2026',
      },
      {
        stars: 4,
        text: "It's a genuinely healthy and supportive space and that itself makes a big difference!",
        name: 'Amit Patel',
        date: 'Feb 22, 2026',
      },
      {
        stars: 4,
        text: 'Team Panha has provided me a constant safe space to be myself and talk about things that bothers me, without any judgement! I wish I could thank each one of them!',
        name: 'Neha Gupta',
        date: 'Mar 5, 2026',
      },
      {
        stars: 5,
        text: 'They guided me through the situation truly helped clear my cluttered mind.',
        name: 'Vikram Singh',
        date: 'Mar 18, 2026',
      },
      {
        stars: 5,
        text: 'I was scared to talk at first in community, thinking if people would judge me, but I fortunately, I was proven completely wrong! They were so supportive!',
        name: 'Ananya Reddy',
        date: 'Apr 1, 2026',
      },
      {
        stars: 5,
        text: 'This community feels like a warm hug on rainy days! I had not been feeling like myself lately, but after having a talk within community, it felt like I AM NOT ALONE! Thank you for it!',
        name: 'Rahul Verma',
        date: 'Apr 5, 2026',
      },
    ],
    [
      {
        stars: 5,
        text: 'A huge thank you, Team Panha! Looking forward to a healthy and safe future! You have been a great support and also, thank you to people who stayed up all the time, and helped me navigate the situation!',
        name: 'Kavya Iyer',
        date: 'Apr 28, 2026',
      },
      {
        stars: 5,
        text: "I really want to appreciate PANHA' s initiative. Often, the things that appear normal are the hardest to talk about. Having a platform like this was truly needed to create a safe and healthy mental space",
        name: 'Arjun Mehta',
        date: 'May 10, 2026',
      },
      {
        stars: 5,
        text: 'They really helped me to clear out my mind, and the community is so supportive!',
        name: 'Sneha Desai',
        date: 'May 12, 2026',
      },
      {
        stars: 5,
        text: 'Buddies are always up for being there for someone, and making them feel that, they are not alone in this!',
        name: 'Rohan Joshi',
        date: 'May 15, 2026',
      },
      {
        stars: 5,
        text: 'Incredibly grateful for the buddies who helped me find calm and support',
        name: 'Divya Nair',
        date: 'Jun 1, 2026',
      },
      {
        stars: 5,
        text: 'Thank you, for being there! I am looking on the brighter side of life now!',
        name: 'Karan Malhotra',
        date: 'Jun 10, 2026',
      },
      {
        stars: 3,
        text: 'This community is genuinely helpful , simply talking things out here gave me the clarity I needed to resolve my issue',
        name: 'Isha Kapoor',
        date: 'Jun 23, 2026',
      },
    ],
  ],
}

export const app = {
  title: 'Connect on the Panha App',
  text: 'Talk to caring buddy and psychologist.',
  stores: [
    {
      small: 'Download on',
      label: 'App Store',
      href: 'https://apps.apple.com/in/app/panha-youre-not-alone/id6788672541',
    },
    {
      small: 'GET IT ON',
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.panhacare.app',
    },
  ],
  closing: 'You are not alone. Just one call away.',
  phones: [
    'Panha Topics Selection Screen Mockup',
    'Panha Anonymous Privacy iPhone Mockup',
    'Panha Live Call iPhone Mockup',
  ],
}

export const contact = {
  title: 'Get in Touch',
  topics: ['Corporate Partner', 'Colleges & Institutes', 'Schools & Coaching', 'Careers / Jobs'],
  fields: {
    firstName: 'First Name*',
    lastName: 'Last Name*',
    email: 'Work Email*',
    company: 'COMPANY*',
    phone: 'Phone Number*',
    issue: 'What are you trying to solve for?*',
  },
  phonePrefix: '+91',
  issuePlaceholder: 'eg: need visibility into employee burnout...',
  submit: 'Send on WhatsApp',
  waysTitle: 'Other ways to connect',
  ways: [
    {
      title: 'Have a query?',
      text: 'Reach out to our support team for any questions or assistance.',
      link: {
        label: 'support@panhacare.com',
        href: 'mailto:support@panhacare.com',
      },
    },
    {
      title: 'Partner with us',
      text: "Want to connect with us or be a part of Panha? We'd love to hear from you.",
      link: {
        label: 'support@panhacare.com',
        href: 'mailto:support@panhacare.com',
      },
    },
    {
      title: 'Registered HQ',
      text: 'New Delhi, India (100% Online Platform). Available nationwide via audio, video & chat.',
      link: {
        label: 'View on Google Maps',
        href: 'https://maps.app.goo.gl/a6armn3R1QegGba4A',
      },
    },
  ],
}

export const footer = {
  newsletter: 'Join our newsletter to stay up to date on feedback and releases.',
  emailLabel: 'Enter your email',
  emailPlaceholder: 'your@email.com',
  subscribe: 'Subscribe',
  privacy: 'By subscribing, you agree to receive communications from us. We never share your data.',
  columns: [
    {
      title: 'Support',
      links: [
        {
          label: 'Help Center',
          href: 'https://forms.gle/NX6RaWR4aWtC1cbG8',
        },
        {
          label: 'Terms and Conditions',
          href: 'https://www.panhacare.com/terms-and-conditions',
        },
        {
          label: 'Privacy Policy',
          href: 'https://www.panhacare.com/privacy-policy',
        },
      ],
    },
    {
      title: 'Information',
      links: [
        {
          label: 'About Us',
          href: 'https://www.panhacare.com/about',
        },
        {
          label: 'Fact Sheet',
          href: 'https://www.panhacare.com/about/facts',
        },
        {
          label: 'Blog',
          href: 'https://www.panhacare.com/blog',
        },
        {
          label: 'Contact Us',
          href: 'https://www.panhacare.com/contact-us',
        },
        {
          label: 'FAQ',
          href: 'https://www.panhacare.com/faq',
        },
      ],
    },
    {
      title: 'Panha Services',
      links: [
        {
          label: 'Counsellors & Psychologists',
          href: 'https://www.panhacare.com/therapist',
        },
        {
          label: 'Talk to a Buddy',
          href: 'https://www.panhacare.com/buddies',
        },
        {
          label: 'For Organizations',
          href: 'https://www.panhacare.com/for-organizations',
        },
        {
          label: 'Blog & Guides',
          href: 'https://www.panhacare.com/blog',
        },
        {
          label: 'Join Buddy Training',
          href: 'https://buddytraining.panhacare.com',
        },
      ],
    },
  ],
  guides: {
    title: 'Blog & Support Guides',
    links: [
      {
        label: 'Therapy & Campus Q&A',
        href: 'https://www.panhacare.com/blog',
      },
      {
        label: 'Online Counselling India',
        href: 'https://www.panhacare.com/online-counselling-india',
      },
      {
        label: 'Counselling in Delhi NCR',
        href: 'https://www.panhacare.com/counselling-in-delhi',
      },
      {
        label: 'Student Counselling',
        href: 'https://www.panhacare.com/student-counselling',
      },
      {
        label: 'Anxiety Support',
        href: 'https://www.panhacare.com/anxiety-support',
      },
      {
        label: 'Peer Support vs Therapy',
        href: 'https://www.panhacare.com/peer-support-vs-therapy',
      },
      {
        label: 'Explore all 20+ guides on Panha Blog →',
        href: 'https://www.panhacare.com/blog',
      },
    ],
  },
  appTitle: 'Panha App',
  stores: [
    {
      small: 'Download on',
      label: 'App Store',
      href: 'https://apps.apple.com/in/app/panha-youre-not-alone/id6788672541',
    },
    {
      small: 'GET IT ON',
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.panhacare.app',
    },
  ],
  emailPrefix: 'Email us:',
  email: {
    label: 'info@panhacare.com',
    href: 'mailto:info@panhacare.com',
  },
  legal: '© 2026 Panha™ | PANHACARE™ EMOTIONAL PRIVATE LIMITED. All rights reserved.',
  social: [
    {
      label: 'FIND IT ON THE Top 10 on LinkedIn',
      href: 'https://www.linkedin.com/company/panha/',
    },
    {
      label: 'X (Twitter)',
      href: 'https://twitter.com/panhacare',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/panhacare/',
    },
    {
      label: 'Quora',
      href: 'https://www.quora.com/profile/Panha-Writes',
    },
    {
      label: 'Medium',
      href: 'https://medium.com/@panhawrites',
    },
  ],
}

export const whatsapp = {
  title: 'Message here',
  note: 'Reply in Minutes',
  label: 'Message here on WhatsApp',
  href: 'https://wa.me/919355343709?text=Hi%20Panha%2C%20I%20want%20to%20talk%20to%20someone.',
}
