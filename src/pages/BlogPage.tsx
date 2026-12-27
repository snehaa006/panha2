import { ArrowRight, BookOpen, MapPin, MessageCircleHeart, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'

const questions = [
  {
    title:
      '1. How much does therapy actually cost in India — and why is there such a big gap between ₹500 and ₹3,000?',
    text: 'If you scroll through Indian mental health forums, pricing confusion is usually question number one. In practice, sessions around ₹500–₹800 are mostly run by fresh graduates or trainees building hours. Mid-level counselling psychologists (1–5 years of experience) usually charge ₹1,000–₹1,500, while senior RCI-registered clinical psychologists or trauma specialists in cities like Delhi, Mumbai, or Bengaluru charge ₹1,700–₹3,000+.',
    text2:
      'Cheaper is not automatically bad, and expensive is not automatically a match—but knowing why prices differ helps you spot red flags. On Panha, 1-on-1 counselling with verified psychologists starts from ₹1,000, and if you just need someone to talk through a rough night without paying clinical fees, trained Panha Buddies are available in under a minute.',
  },
  {
    title:
      '2. Counselling Psychologist vs Clinical Psychologist vs Psychiatrist — who should I actually book?',
    text: 'A lot of people lose weeks simply because they pick the wrong title. Here is the simplest rule of thumb: book a Counselling Psychologist when you are dealing with relationship conflict, breakups, career stress, grief, self-esteem, or feeling stuck in life.',
    text2:
      'Book an RCI-registered Clinical Psychologist (M.Phil. in Clinical Psychology) if you are dealing with persistent panic attacks, OCD, deep trauma, severe anxiety, or clinical depression. And consult a Psychiatrist (an MD doctor) when symptoms feel physically disabling (like severe insomnia or mood episodes) and you may need medical evaluation or medication alongside talk therapy.',
  },
  {
    title: '3. How do I know if a psychologist is genuinely qualified and not just a "life coach"?',
    text: 'Anyone can put "mental health coach" in an Instagram bio, so it is smart to be skeptical. Look for an actual M.A. or M.Sc. in Counselling/Clinical Psychology at minimum, and for clinical conditions, look for an M.Phil. in Clinical Psychology recognized by the Rehabilitation Council of India (RCI).',
    text2:
      'On Panha, therapist profiles list their degrees (such as M.Sc., M.Phil., Ph.D.), years of experience, and areas of focus upfront so you do not have to guess before paying.',
  },
  {
    title: '4. What if I live with parents or flatmates and cannot speak openly on video?',
    text: 'This comes up constantly among Indian students and young professionals. You do not have to force a video call if your home is noisy or thin-walled. Many people take audio-only sessions with earphones from a balcony, a parked car, or an evening walk—or start with encrypted text chat.',
    text2:
      'Both Panha counselling appointments and Buddy sessions support audio and chat alongside video, and your personal phone number is never shared.',
  },
  {
    title: '5. Can I talk to a therapist in Hindi or Hinglish instead of formal English?',
    text: 'Yes, and it often makes a huge difference. Emotions sit differently in your first language—explaining family pressure or heartache in Hindi, Hinglish, Marathi, Bengali, or Punjabi feels far less exhausting than translating yourself mid-sentence.',
    text2:
      'On Panha, you can filter therapists directly by spoken language before booking so you match with someone fluent in how you naturally speak.',
  },
  {
    title: '6. Will my therapist judge me or tell my family / office HR what I say?',
    text: 'Qualified psychologists follow strict confidentiality ethics: what you discuss stays between you and your therapist, and individual accounts on Panha are completely separate from any workplace or college.',
    text2:
      'The only standard legal/ethical exception anywhere in mental healthcare is immediate physical danger (active risk of hurting yourself or someone else). For anything else—relationships, mistakes, doubts, anger—a good therapist listens without lecturing.',
  },
  {
    title: '7. What if I book a therapist and do not feel comfortable with them?',
    text: 'People on Reddit often compare finding a therapist to dating: even a highly qualified psychologist might not match your personality or communication pace. That does not mean therapy failed for you.',
    text2:
      'Treat your first 1–2 sessions as a two-way vibe check. Notice if you feel heard rather than talked over. On Panha, you are never locked into a single therapist—you can switch to another specialist anytime.',
  },
  {
    title: '8. What actually happens in the first therapy session? Do I need a script?',
    text: 'No script needed. The first session is mostly an intake conversation: the psychologist asks what brought you in right now, a bit about your daily routine, sleep, and background, and helps you map out what you want from sessions.',
    text2:
      'If your mind goes blank, just start with two simple lines: what has felt heaviest over the last month, and what you hope feels different a few weeks from now.',
  },
  {
    title: '9. Is online therapy really as effective as visiting a clinic in Delhi, Mumbai, or Bengaluru?',
    text: 'For anxiety, stress, relationship issues, overthinking, and depression, consistent attendance matters far more than sitting on a clinic sofa. In metro cities, a 50-minute clinic visit easily eats 3 hours in traffic—which makes people drop out after two sessions.',
    text2:
      'Online counselling removes the commute while keeping the same evidence-based approaches (like CBT and trauma-informed therapy).',
  },
]

const supportGuides = [
  {
    href: '/online-counselling-india',
    label: 'Online Counselling India',
    title: 'Best Online Counselling in India: Verified Psychologists & Immediate Peer Support',
  },
  {
    href: '/counselling-in-delhi',
    label: 'Counselling in Delhi NCR',
    title: 'Best Counselling in Delhi NCR: Verified Psychologists & Immediate Peer Support',
  },
  {
    href: '/emotional-support',
    label: 'Emotional Support',
    title: 'Need Emotional Support? Safe, Anonymous Listening When You Feel Overwhelmed',
  },
  {
    href: '/talk-to-someone',
    label: 'Talk to Someone Now',
    title: 'Talk to Someone Now: Private, Anonymous Listening Without Judgment',
  },
  {
    href: '/student-counselling',
    label: 'Student Counselling',
    title: 'Student Counselling in India: Safe Support for College, Exams & Hostel Life',
  },
  {
    href: '/peer-support-vs-therapy',
    label: 'Peer Support vs Counselling',
    title: 'Peer Support vs Counselling: How to Choose the Right Care for You',
  },
  {
    href: '/anxiety-support',
    label: 'Anxiety Support',
    title: 'Anxiety Support Online: Calm Overwhelm & Connect With Someone Who Understands',
  },
  {
    href: '/stress-support',
    label: 'Stress & Burnout Support',
    title: 'Stress Support Online: Recover From Burnout & Daily Pressure Safely',
  },
  {
    href: '/loneliness-support',
    label: 'Loneliness Support',
    title: 'Loneliness Support: Genuine Human Connection When You Feel Alone',
  },
  {
    href: '/breakup-support',
    label: 'Breakup Support',
    title: 'Breakup Support: Safe Space to Process Heartbreak & Move Forward',
  },
  {
    href: '/exam-stress-support',
    label: 'Exam Stress Support',
    title: 'Exam Stress Support: Calm Pressure Before Boards, Competitive Exams & Finals',
  },
  {
    href: '/overthinking-help',
    label: 'Overthinking Help',
    title: 'Help for Overthinking: Break Late-Night Loops & Find Mental Quiet',
  },
]

const cityGuides = [
  { href: '/counselling-in/mumbai', label: 'Counselling in Mumbai' },
  { href: '/counselling-in/bengaluru', label: 'Counselling in Bengaluru' },
  { href: '/counselling-in/pune', label: 'Counselling in Pune' },
  { href: '/counselling-in/hyderabad', label: 'Counselling in Hyderabad' },
  { href: '/counselling-in/jaipur', label: 'Counselling in Jaipur' },
  { href: '/counselling-in/chennai', label: 'Counselling in Chennai' },
  { href: '/counselling-in/kolkata', label: 'Counselling in Kolkata' },
  { href: '/counselling-in/ahmedabad', label: 'Counselling in Ahmedabad' },
  { href: '/counselling-in/chandigarh', label: 'Counselling in Chandigarh' },
  { href: '/counselling-in/lucknow', label: 'Counselling in Lucknow' },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-50/70 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <article className="max-w-4xl mx-auto space-y-8">
        <header className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xs space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0073B1] text-xs font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            Panha Community Guide
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Honest Answers to the Therapy Questions Indians Actually Ask Online
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {
              'Before booking a psychologist or talking to someone for the first time, most people end up searching late at night on Reddit or Google: '
            }
            <em>
              How much does it really cost? Will they tell my parents? What if the first therapist feels
              awkward?
            </em>
            {' Here are clear, practical answers with zero jargon.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/therapist"
              className="inline-flex items-center gap-2 rounded-full bg-[#0073B1] hover:bg-[#005D8F] text-white px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors"
            >
              <span>Browse Verified Psychologists</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/buddies"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white hover:border-[#0073B1] hover:text-[#0073B1] text-slate-800 px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors"
            >
              <MessageCircleHeart className="w-4 h-4 text-[#0073B1]" />
              <span>{'Find Your Buddy (< 1 Min)'}</span>
            </Link>
          </div>
        </header>
        <div className="space-y-5">
          {questions.map((item) => (
            <section
              key={item.title}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">{item.title}</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{item.text}</p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{item.text2}</p>
            </section>
          ))}
          <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              10. What if I just need someone to hear me out tonight without waiting for an appointment?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Not every heavy night needs a formal clinical intake, and sometimes waiting three days for a
              slot feels too long. That is why Panha pairs clinical psychologists with trained peer listeners
              (Buddies) who connect in under a minute for immediate, judgement-free listening.
            </p>
          </section>
          <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              11. I study at a private university like Amity, Ashoka, Jindal, NMIMS, or Symbiosis — if I talk
              to a therapist on Panha, does my college or family ever find out?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Never. Students at large private campuses across Noida, Gurgaon, Sonipat, Mumbai, Pune, and
              Bengaluru often hesitate to visit an on-campus counselling cell because they worry about gossip,
              hostel wardens, or parents getting notified.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Panha is 100% independent of your university. Your sessions, chat history, and bookings remain
              strictly confidential—your college administration, faculty, and family are never informed, and
              your phone number stays private.
            </p>
          </section>
          <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              12. How do students at fast-paced campuses handle burnout, lifestyle pressure, loneliness, and
              breakups away from home?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              On high-energy campuses—whether you are in Noida (Amity), Sonipat (Ashoka/Jindal), Delhi
              University, Mumbai (NMIMS), or Bengaluru (Christ)—everyone looks confident on Instagram, which
              makes feeling lonely or burnt out even harder to admit.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Between CGPA competition, internships, relationship stress, and social comparison, having a
              neutral person outside your friend circle changes everything. You can talk to a Panha Buddy in
              under a minute late at night, or book a verified psychologist for structured 1-on-1 counselling
              in English or Hindi.
            </p>
          </section>
        </div>
        <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
              <ShieldCheck className="w-5 h-5 text-[#0073B1]" />
              <h2>All Support &amp; Counselling Guides</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              In-depth, practical guides on anxiety, stress, breakups, student mental health, and online
              counselling across India.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {supportGuides.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-200 p-4 transition-all flex flex-col justify-between gap-2"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0073B1]">
                    {item.label}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0073B1] mt-1 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0073B1]">
                  {'Read guide '}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
              <MapPin className="w-4 h-4 text-[#0073B1]" />
              <h3>City-Wise Online Counselling Guides</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
              {cityGuides.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0073B1] transition-colors text-center"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="pt-2 flex flex-wrap gap-2.5">
            <Link
              to="/student-counselling"
              className="px-3.5 py-2 rounded-full bg-slate-50 hover:bg-blue-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0073B1]"
            >
              Student Counselling India
            </Link>
            <Link
              to="/for-organizations/colleges"
              className="px-3.5 py-2 rounded-full bg-slate-50 hover:bg-blue-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0073B1]"
            >
              College &amp; University Wellness
            </Link>
          </div>
        </section>
      </article>
    </div>
  )
}
