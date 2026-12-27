/** Every word on the two list pages, `/buddies` and `/therapist`. */

const buddyPoints = [
  {
    title: 'Under 1 Minute & 10 Mins Free',
    text: 'No appointment waitlists. Connect instantly and try your first 10 minutes free on the Panha app.',
  },
  {
    title: 'Audio Call or Private Chat',
    text: 'Your phone number and name stay completely private. Zero camera pressure—audio-only or text chat anytime.',
  },
  {
    title: 'Vetted Active Listeners',
    text: 'Many Buddies are psychology students & empathetic listeners trained in confidential, judgement-free support.',
  },
]

const buddyRows = [
  {
    topic: 'Core Need',
    first: 'Feeling lonely, breakup venting, late-night overthinking, daily stress',
    second: 'Clinical anxiety, depression, trauma, couples therapy, structured CBT',
  },
  {
    topic: 'Identity & Privacy',
    first: '100% anonymous audio or chat—no camera needed',
    second: '100% confidential 1-on-1 booked sessions (chat, audio, or video)',
  },
  {
    topic: 'Wait Time',
    first: 'Connects in under 60 seconds (First 10 mins free)',
    second: 'Same-day & scheduled 45-minute appointment slots',
  },
]

const buddyGuides = [
  { href: '/talk-to-someone', label: 'Talk to Someone Now' },
  { href: '/emotional-support', label: 'Emotional Support India' },
  { href: '/loneliness-support', label: 'Loneliness Support' },
  { href: '/overthinking-help', label: 'Overthinking Help' },
  { href: '/breakup-support', label: 'Breakup Support' },
  { href: '/stress-support', label: 'Stress & Burnout' },
  { href: '/exam-stress-support', label: 'Exam & Hostel Stress' },
  { href: '/student-counselling', label: 'Student Counselling' },
  { href: '/anxiety-support', label: 'Anxiety Support' },
  { href: '/peer-support-vs-therapy', label: 'Peer Support vs Therapy' },
  { href: '/blog', label: 'Honest Q&A Blog' },
]

const buddyQuestions = [
  {
    q: 'What is a Panha Buddy and how does peer support work?',
    a: 'A Panha Buddy is a trained, vetted peer listener who offers 100% anonymous, non-judgmental emotional support via private audio call or chat. You connect in under a minute whenever you want to talk through loneliness, overthinking, breakups, college stress, or work burnout.',
  },
  {
    q: 'How fast can I connect with a Panha Buddy?',
    a: 'Live Buddies connect in under 60 seconds on the Panha app or web. There are no long waitlists or multi-week intake forms—just pick a listener who understands your situation and start talking.',
  },
  {
    q: 'Is talking to a Panha Buddy completely anonymous?',
    a: 'Yes. Your real name, phone number, and personal identity are never shared with any Buddy. Calls and chats run inside Panha’s encrypted platform with no video camera required.',
  },
  {
    q: 'Are the first 10 minutes with a Panha Buddy free?',
    a: 'Yes. New users can try their first 10 minutes with a Buddy free on the Panha app—no credit card or upfront commitment required—so you can feel the comfort before deciding to continue.',
  },
  {
    q: 'When should I choose a Buddy instead of a Therapist?',
    a: 'Talk to a Buddy when you feel lonely at 2 AM, need someone to vent to without family or friend judgment, or are dealing with everyday stress, hostel adjustment, or heartbreak. Book a verified Psychologist on Panha when you want structured clinical therapy (like CBT) or have persistent anxiety or depression.',
  },
  {
    q: 'Can college and university students use Panha anonymously?',
    a: 'Yes. Many students from Delhi University, Amity, engineering, medical, and coaching hostels use Panha because hostel rooms lack privacy and campus counselling records can feel awkward. You can chat or do an audio-only session privately from your phone.',
  },
  {
    q: 'What languages do Panha Buddies speak?',
    a: 'Panha Buddies speak English, Hindi, Hinglish, and several regional Indian languages so you can vent naturally without translating your feelings.',
  },
  {
    q: 'What if I feel awkward and do not know how to start talking?',
    a: 'That is completely normal. You do not need a script—you can simply say "I do not know where to begin." Every Panha Buddy is trained in active, empathetic listening and moves at your pace.',
  },
]

const therapistPoints = [
  {
    title: 'Private Chat Sessions',
    text: 'Ideal when sharing a room or wanting a written, reflective 45-minute session starting from ₹1,000.',
  },
  {
    title: 'Audio Counselling Calls',
    text: 'Speak openly over private voice call with zero camera pressure and full identity protection.',
  },
  {
    title: '1-on-1 Video Therapy',
    text: 'Face-to-face clinical sessions with RCI-registered and M.Phil./Ph.D. psychologists in your preferred language.',
  },
]

const therapistRows = [
  {
    topic: 'Best For',
    first: 'Anxiety, depression, trauma, couples therapy, burnout, clinical care',
    second: 'Immediate venting, loneliness, breakup talk, daily stress',
  },
  {
    topic: 'Qualifications',
    first: 'M.Sc. / M.Phil. / Ph.D. & RCI-registered specialists',
    second: 'Trained psychology students & vetted active listeners',
  },
  {
    topic: 'Availability',
    first: 'Booked 45-minute slots (chat, audio, or video)',
    second: 'Instant connection in under 1 minute',
  },
]

const concernGuides = [
  { href: '/online-counselling-india', label: 'Best Online Counselling in India' },
  { href: '/counselling-in-delhi', label: 'Best Counselling in Delhi NCR' },
  { href: '/anxiety-support', label: 'Anxiety Support' },
  { href: '/stress-support', label: 'Stress & Burnout' },
  { href: '/breakup-support', label: 'Breakup & Relationship Support' },
  { href: '/overthinking-help', label: 'Overthinking Help' },
  { href: '/loneliness-support', label: 'Loneliness Support' },
  { href: '/student-counselling', label: 'Student Counselling' },
  { href: '/exam-stress-support', label: 'Exam Stress Support' },
  { href: '/peer-support-vs-therapy', label: 'Peer Support vs Therapy' },
]

const cityGuides = [
  { href: '/counselling-in-delhi', label: 'Counselling in Delhi' },
  { href: '/counselling-in/mumbai', label: 'Counselling in Mumbai' },
  { href: '/counselling-in/bengaluru', label: 'Counselling in Bengaluru' },
  { href: '/counselling-in/pune', label: 'Counselling in Pune' },
  { href: '/counselling-in/hyderabad', label: 'Counselling in Hyderabad' },
  { href: '/counselling-in/chennai', label: 'Counselling in Chennai' },
  { href: '/counselling-in/kolkata', label: 'Counselling in Kolkata' },
  { href: '/counselling-in/jaipur', label: 'Counselling in Jaipur' },
  { href: '/counselling-in/ahmedabad', label: 'Counselling in Ahmedabad' },
  { href: '/counselling-in/chandigarh', label: 'Counselling in Chandigarh' },
  { href: '/counselling-in/lucknow', label: 'Counselling in Lucknow' },
]

const therapistQuestions = [
  {
    q: 'How do I book an online counselling session on Panha?',
    a: 'Browse verified psychologists on this page, filter by concern (anxiety, relationships, career, CBT, or trauma) or preferred language, and select a specialist to book a 45-minute confidential chat, audio call, or video counselling slot.',
  },
  {
    q: 'Are therapists on Panha qualified and RCI-registered?',
    a: 'Yes. Panha lists qualified Counselling and Clinical Psychologists holding M.Sc., M.Phil. (RCI-recognized), or Ph.D. degrees with 5 to 20+ years of clinical experience across evidence-based therapies such as CBT, couples therapy, and trauma-informed care.',
  },
  {
    q: 'How much does online therapy cost in India on Panha?',
    a: 'Session fees vary by therapist experience and format. On Panha, 1-on-1 chat counselling starts from ₹1,000 per session, with audio and video counselling typically ranging between ₹1,000 and ₹3,000 for a private 45-minute appointment.',
  },
  {
    q: 'Which languages are supported by Panha psychologists?',
    a: 'You can filter and book sessions in English, Hindi, Bengali, Marathi, Punjabi, Telugu, and other regional Indian languages so you can express yourself comfortably.',
  },
  {
    q: 'What is the difference between a Panha Buddy and a Psychologist?',
    a: 'A Panha Buddy is a trained peer listener for immediate, everyday emotional venting in under a minute. A Psychologist provides structured, clinical 1-on-1 counselling for ongoing concerns like anxiety, depression, relationship conflict, trauma, and burnout.',
  },
  {
    q: 'Is online counselling on Panha private and confidential?',
    a: 'Yes. All sessions take place over private, encrypted chat, audio, or video. Your personal phone number is never exposed, and you can choose audio-only or chat if you prefer extra privacy at home.',
  },
  {
    q: 'Counselling Psychologist vs Clinical Psychologist vs Psychiatrist — who should I choose?',
    a: 'Book a Counselling Psychologist for relationship stress, career burnout, grief, or life transitions. Book an RCI-registered Clinical Psychologist (M.Phil.) for deeper anxiety, OCD, trauma, or clinical depression. See a Psychiatrist (MD) if you need medical evaluation or prescription medication alongside therapy.',
  },
  {
    q: 'What if I do not click with my first therapist?',
    a: 'Therapy works best when you feel genuinely heard and safe—it is normal to try 1 or 2 sessions to test the fit. On Panha, you are never locked into a package with one person and can easily book a different psychologist from the directory.',
  },
]

export const buddiesPage = {
  switch: { here: 'Buddy', there: 'Therapist' },
  title: 'Find Your Buddy',
  live: 'Live Now',
  text: "One Call Away — You're Not Alone. Connect with buddies who understand what you are going through.",
  search: 'Search buddies...',
  filterTitle: 'Filter by Challenge',
  filteredBy: 'Filtered by:',
  card: { role: 'Buddy', live: 'Live', offline: 'Offline', profile: 'Profile', talk: 'Talk Now' },
  empty: {
    title: 'No buddies found',
    noMatch: 'No buddies match the selected filter.',
    noResult: (query: string) => `No results for "${query}". Try a different name or challenge.`,
    reset: 'Reset All Filters',
  },
  total: (count: number) => `Showing all ${count} buddies • All Live Now`,
  guide: {
    badge: '100% Anonymous Peer-Support Network in India',
    title: 'Talk to a Trained Peer Listener (Buddy) Online — Anonymously',
    text: 'Panha connects you with 41+ trained, compassionate Buddies across India in under a minute for confidential 1-on-1 emotional support. When you are overthinking late at night, navigating a breakup, feeling lonely in a new city or hostel, or just need someone who listens without advice or judgment, your Buddy is one call away.',
    points: buddyPoints,
  },
  compare: {
    title: 'Peer Support Buddy vs Online Psychologist: Which Fits Right Now?',
    text: 'Panha gives you both options—start with immediate listening from a Buddy, or book clinical care with a psychologist.',
    columns: ['When to Choose', 'Panha Buddy (Peer Listener)', 'Panha Psychologist (Therapist)'],
    rows: buddyRows,
    last: {
      topic: 'Next Step',
      first: 'Pick any live Buddy above',
      second: { label: 'Browse Verified Psychologists →', href: '/therapist' },
    },
  },
  guides: [
    {
      title: 'Explore Peer Support & Emotional Wellness Guides',
      text: 'Not sure what kind of support fits what you are carrying today? Explore our India-focused guides and honest Q&As.',
      links: buddyGuides,
    },
  ],
  faq: { title: 'Frequently Asked Questions About Panha Buddies', items: buddyQuestions },
}

export const therapistsPage = {
  switch: { here: 'Therapists', there: 'Buddies' },
  title: 'Talk to Verified Psychologists & Therapists Online',
  text: 'Book confidential 1-on-1 chat, audio, or video counselling in India for anxiety, relationships, stress, and personal growth.',
  search: 'Search therapists, concerns, skills...',
  topic: 'Topic:',
  language: 'Lang:',
  allLanguages: 'All Languages',
  sort: 'Sort:',
  clear: 'Clear All',
  available: (count: number) => `Available Therapists (${count})`,
  instant: {
    title: 'Talk to a Buddy instantly',
    text: "We'll connect you to the best peer available now",
    cta: 'CONNECT NOW',
    href: '/buddies',
  },
  card: {
    sessions: 'Sessions',
    noSlot: 'Available on App',
    privacy: '100% Private',
    profile: 'Profile',
    book: 'Book Session',
  },
  empty: {
    title: 'No Therapists Found',
    text: "We couldn't find any therapist matching your current search filters. Try adjusting your filters or resetting them.",
    reset: 'Reset All Filters',
  },
  guide: {
    badge: 'Verified Mental Health Professionals',
    title: 'Online Counselling & Therapy in India on Panha',
    text: 'Panha connects you with 10+ verified Counselling and Clinical Psychologists across India for confidential 1-on-1 therapy. Whether you are dealing with persistent anxiety, relationship conflict, workplace burnout, grief, or family stress, you can book an evidence-based session from home without commute delays.',
    points: therapistPoints,
  },
  compare: {
    title: 'Should You Book a Psychologist or Talk to a Panha Buddy?',
    text: 'Choose structured clinical therapy for deeper healing, or peer support when you just need someone to listen right now.',
    columns: ['Feature', 'Verified Psychologist (Therapist)', 'Panha Buddy (Peer Listener)'],
    rows: therapistRows,
    last: {
      topic: 'Where to Start',
      first: 'Select any therapist above',
      second: { label: 'Find Your Buddy →', href: '/buddies' },
    },
  },
  guides: [
    {
      title: 'Explore Counselling by Concern',
      text: 'Read dedicated guides on common mental health challenges and connect with the right support format.',
      links: concernGuides,
    },
    {
      title: 'Online Counselling Across Indian Cities',
      text: 'Attend confidential therapy from anywhere in India in English, Hindi, and regional languages.',
      links: cityGuides,
    },
  ],
  faq: { title: 'Frequently Asked Questions About Online Counselling', items: therapistQuestions },
}

/** The parts of a list page that follow the list itself. */
export type GuideCopy = Pick<typeof buddiesPage, 'guide' | 'compare' | 'guides' | 'faq'>
