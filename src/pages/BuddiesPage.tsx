import {
  ChevronDown,
  CircleCheck,
  CircleQuestionMark,
  Clock,
  MessageSquareHeart,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import BuddyExplorer from '@/components/buddies/BuddyExplorer'
import { buddies } from '@/data/profiles'
import { Link } from 'react-router'

const highlights = [
  {
    Icon: Clock,
    label: 'Under 1 Minute & 10 Mins Free',
    text: 'No appointment waitlists. Connect instantly and try your first 10 minutes free on the Panha app.',
  },
  {
    Icon: PhoneCall,
    label: 'Audio Call or Private Chat',
    text: 'Your phone number and name stay completely private. Zero camera pressure—audio-only or text chat anytime.',
  },
  {
    Icon: MessageSquareHeart,
    label: 'Vetted Active Listeners',
    text: 'Many Buddies are psychology students & empathetic listeners trained in confidential, judgement-free support.',
  },
]

const benefits = [
  {
    text: 'Core Need',
    text2: 'Feeling lonely, breakup venting, late-night overthinking, daily stress',
    text3: 'Clinical anxiety, depression, trauma, couples therapy, structured CBT',
  },
  {
    text: 'Identity & Privacy',
    text2: '100% anonymous audio or chat—no camera needed',
    text3: '100% confidential 1-on-1 booked sessions (chat, audio, or video)',
  },
  {
    text: 'Wait Time',
    text2: 'Connects in under 60 seconds (First 10 mins free)',
    text3: 'Same-day & scheduled 45-minute appointment slots',
  },
]

const guides = [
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

const faqs = [
  {
    label: 'What is a Panha Buddy and how does peer support work?',
    text: 'A Panha Buddy is a trained, vetted peer listener who offers 100% anonymous, non-judgmental emotional support via private audio call or chat. You connect in under a minute whenever you want to talk through loneliness, overthinking, breakups, college stress, or work burnout.',
  },
  {
    label: 'How fast can I connect with a Panha Buddy?',
    text: 'Live Buddies connect in under 60 seconds on the Panha app or web. There are no long waitlists or multi-week intake forms—just pick a listener who understands your situation and start talking.',
  },
  {
    label: 'Is talking to a Panha Buddy completely anonymous?',
    text: 'Yes. Your real name, phone number, and personal identity are never shared with any Buddy. Calls and chats run inside Panha’s encrypted platform with no video camera required.',
  },
  {
    label: 'Are the first 10 minutes with a Panha Buddy free?',
    text: 'Yes. New users can try their first 10 minutes with a Buddy free on the Panha app—no credit card or upfront commitment required—so you can feel the comfort before deciding to continue.',
  },
  {
    label: 'When should I choose a Buddy instead of a Therapist?',
    text: 'Talk to a Buddy when you feel lonely at 2 AM, need someone to vent to without family or friend judgment, or are dealing with everyday stress, hostel adjustment, or heartbreak. Book a verified Psychologist on Panha when you want structured clinical therapy (like CBT) or have persistent anxiety or depression.',
  },
  {
    label: 'Can college and university students use Panha anonymously?',
    text: 'Yes. Many students from Delhi University, Amity, engineering, medical, and coaching hostels use Panha because hostel rooms lack privacy and campus counselling records can feel awkward. You can chat or do an audio-only session privately from your phone.',
  },
  {
    label: 'What languages do Panha Buddies speak?',
    text: 'Panha Buddies speak English, Hindi, Hinglish, and several regional Indian languages so you can vent naturally without translating your feelings.',
  },
  {
    label: 'What if I feel awkward and do not know how to start talking?',
    text: 'That is completely normal. You do not need a script—you can simply say "I do not know where to begin." Every Panha Buddy is trained in active, empathetic listening and moves at your pace.',
  },
]

export default function BuddiesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-[#f0f7ff] to-slate-50 pt-2 md:pt-4 pb-20 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-400/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[35%] h-[35%] bg-indigo-400/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10">
        <BuddyExplorer buddies={buddies} />
        <section
          aria-label="Anonymous Peer Support Guide and Frequently Asked Questions"
          className="max-w-6xl mx-auto px-4 pt-2 pb-6"
        >
          <details className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <summary className="list-none cursor-pointer select-none px-5 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors [&amp;::-webkit-details-marker]:hidden">
              <div className="flex items-center gap-2.5 min-w-0">
                <CircleQuestionMark className="w-4 h-4 sm:w-5 sm:h-5 text-[#0073B1] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                  Peer Support Guide, Topics &amp; FAQs (8)
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0073B1] shrink-0">
                <span className="group-open:hidden">View</span>
                <span className="hidden group-open:inline">Hide</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-open:rotate-180" />
              </span>
            </summary>
            <div className="border-t border-slate-100 p-4 sm:p-6 space-y-8 bg-slate-50/40">
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
                <div className="max-w-3xl space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0073B1] text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    100% Anonymous Peer-Support Network in India
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Talk to a Trained Peer Listener (Buddy) Online — Anonymously
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Panha connects you with 41+ trained, compassionate Buddies across India in under a minute
                    for confidential 1-on-1 emotional support. When you are overthinking late at night,
                    navigating a breakup, feeling lonely in a new city or hostel, or just need someone who
                    listens without advice or judgment, your Buddy is one call away.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-slate-50 border border-slate-100 p-4 space-y-1.5"
                    >
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                        <item.Icon className="w-4 h-4 text-[#0073B1]" />
                        <span>{item.label}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-4">
                <div className="space-y-1">
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                    Peer Support Buddy vs Online Psychologist: Which Fits Right Now?
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Panha gives you both options—start with immediate listening from a Buddy, or book clinical
                    care with a psychologist.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-900">
                        <th className="py-3 pr-4 font-bold">When to Choose</th>
                        <th className="py-3 px-4 font-bold text-[#0073B1]">Panha Buddy (Peer Listener)</th>
                        <th className="py-3 pl-4 font-bold">Panha Psychologist (Therapist)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      {benefits.map((item) => (
                        <tr key={item.text}>
                          <td className="py-3 pr-4 font-semibold text-slate-800">{item.text}</td>
                          <td className="py-3 px-4">{item.text2}</td>
                          <td className="py-3 pl-4">{item.text3}</td>
                        </tr>
                      ))}
                      <tr>
                        <td className="py-3 pr-4 font-semibold text-slate-800">Next Step</td>
                        <td className="py-3 px-4">Pick any live Buddy above</td>
                        <td className="py-3 pl-4">
                          <Link to="/therapist" className="text-[#0073B1] font-semibold hover:underline">
                            Browse Verified Psychologists →
                          </Link>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                  <Sparkles className="w-4 h-4 text-[#0073B1]" />
                  <h2>Explore Peer Support &amp; Emotional Wellness Guides</h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600">
                  Not sure what kind of support fits what you are carrying today? Explore our India-focused
                  guides and honest Q&amp;As.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {guides.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="px-3 py-1.5 rounded-full bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs font-semibold text-slate-700 hover:text-[#0073B1] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5">
                <div className="flex items-center gap-2">
                  <CircleQuestionMark className="w-5 h-5 text-[#0073B1]" />
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                    Frequently Asked Questions About Panha Buddies
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {faqs.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-slate-50/80 border border-slate-100 p-4 sm:p-5 space-y-2"
                    >
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-start gap-2">
                        <CircleCheck className="w-4 h-4 text-[#0073B1] shrink-0 mt-1" />
                        <span>{item.label}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </details>
        </section>
      </div>
    </div>
  )
}
