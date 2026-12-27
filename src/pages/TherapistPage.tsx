import {
  ChevronDown,
  CircleCheck,
  CircleQuestionMark,
  MapPin,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react'
import TherapistExplorer from '@/components/therapists/TherapistExplorer'
import { therapists } from '@/data/profiles'
import { Link } from 'react-router'

const highlights = [
  {
    Icon: MessageSquare,
    label: 'Private Chat Sessions',
    text: 'Ideal when sharing a room or wanting a written, reflective 45-minute session starting from ₹1,000.',
  },
  {
    Icon: PhoneCall,
    label: 'Audio Counselling Calls',
    text: 'Speak openly over private voice call with zero camera pressure and full identity protection.',
  },
  {
    Icon: Video,
    label: '1-on-1 Video Therapy',
    text: 'Face-to-face clinical sessions with RCI-registered and M.Phil./Ph.D. psychologists in your preferred language.',
  },
]

const benefits = [
  {
    text: 'Best For',
    text2: 'Anxiety, depression, trauma, couples therapy, burnout, clinical care',
    text3: 'Immediate venting, loneliness, breakup talk, daily stress',
  },
  {
    text: 'Qualifications',
    text2: 'M.Sc. / M.Phil. / Ph.D. & RCI-registered specialists',
    text3: 'Trained psychology students & vetted active listeners',
  },
  {
    text: 'Availability',
    text2: 'Booked 45-minute slots (chat, audio, or video)',
    text3: 'Instant connection in under 1 minute',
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

const faqs = [
  {
    label: 'How do I book an online counselling session on Panha?',
    text: 'Browse verified psychologists on this page, filter by concern (anxiety, relationships, career, CBT, or trauma) or preferred language, and select a specialist to book a 45-minute confidential chat, audio call, or video counselling slot.',
  },
  {
    label: 'Are therapists on Panha qualified and RCI-registered?',
    text: 'Yes. Panha lists qualified Counselling and Clinical Psychologists holding M.Sc., M.Phil. (RCI-recognized), or Ph.D. degrees with 5 to 20+ years of clinical experience across evidence-based therapies such as CBT, couples therapy, and trauma-informed care.',
  },
  {
    label: 'How much does online therapy cost in India on Panha?',
    text: 'Session fees vary by therapist experience and format. On Panha, 1-on-1 chat counselling starts from ₹1,000 per session, with audio and video counselling typically ranging between ₹1,000 and ₹3,000 for a private 45-minute appointment.',
  },
  {
    label: 'Which languages are supported by Panha psychologists?',
    text: 'You can filter and book sessions in English, Hindi, Bengali, Marathi, Punjabi, Telugu, and other regional Indian languages so you can express yourself comfortably.',
  },
  {
    label: 'What is the difference between a Panha Buddy and a Psychologist?',
    text: 'A Panha Buddy is a trained peer listener for immediate, everyday emotional venting in under a minute. A Psychologist provides structured, clinical 1-on-1 counselling for ongoing concerns like anxiety, depression, relationship conflict, trauma, and burnout.',
  },
  {
    label: 'Is online counselling on Panha private and confidential?',
    text: 'Yes. All sessions take place over private, encrypted chat, audio, or video. Your personal phone number is never exposed, and you can choose audio-only or chat if you prefer extra privacy at home.',
  },
  {
    label: 'Counselling Psychologist vs Clinical Psychologist vs Psychiatrist — who should I choose?',
    text: 'Book a Counselling Psychologist for relationship stress, career burnout, grief, or life transitions. Book an RCI-registered Clinical Psychologist (M.Phil.) for deeper anxiety, OCD, trauma, or clinical depression. See a Psychiatrist (MD) if you need medical evaluation or prescription medication alongside therapy.',
  },
  {
    label: 'What if I do not click with my first therapist?',
    text: 'Therapy works best when you feel genuinely heard and safe—it is normal to try 1 or 2 sessions to test the fit. On Panha, you are never locked into a package with one person and can easily book a different psychologist from the directory.',
  },
]

export default function TherapistPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-0 pb-10">
      <TherapistExplorer therapists={therapists} />
      <section
        aria-label="Online Counselling Guide and Frequently Asked Questions"
        className="max-w-[1340px] mx-auto px-4 md:px-6 lg:px-8 pt-2 pb-6"
      >
        <details className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <summary className="list-none cursor-pointer select-none px-5 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors [&amp;::-webkit-details-marker]:hidden">
            <div className="flex items-center gap-2.5 min-w-0">
              <CircleQuestionMark className="w-4 h-4 sm:w-5 sm:h-5 text-[#0073B1] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                Online Counselling Guide, Cities &amp; FAQs (8)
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
                  Verified Mental Health Professionals
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Online Counselling &amp; Therapy in India on Panha
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Panha connects you with 10+ verified Counselling and Clinical Psychologists across India for
                  confidential 1-on-1 therapy. Whether you are dealing with persistent anxiety, relationship
                  conflict, workplace burnout, grief, or family stress, you can book an evidence-based session
                  from home without commute delays.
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
                  Should You Book a Psychologist or Talk to a Panha Buddy?
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Choose structured clinical therapy for deeper healing, or peer support when you just need
                  someone to listen right now.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-900">
                      <th className="py-3 pr-4 font-bold">Feature</th>
                      <th className="py-3 px-4 font-bold text-[#0073B1]">
                        Verified Psychologist (Therapist)
                      </th>
                      <th className="py-3 pl-4 font-bold">Panha Buddy (Peer Listener)</th>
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
                      <td className="py-3 pr-4 font-semibold text-slate-800">Where to Start</td>
                      <td className="py-3 px-4">Select any therapist above</td>
                      <td className="py-3 pl-4">
                        <Link to="/buddies" className="text-[#0073B1] font-semibold hover:underline">
                          Find Your Buddy →
                        </Link>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                  <Sparkles className="w-4 h-4 text-[#0073B1]" />
                  <h2>Explore Counselling by Concern</h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600">
                  Read dedicated guides on common mental health challenges and connect with the right support
                  format.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {concernGuides.map((item) => (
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
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                  <MapPin className="w-4 h-4 text-[#0073B1]" />
                  <h2>Online Counselling Across Indian Cities</h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600">
                  Attend confidential therapy from anywhere in India in English, Hindi, and regional
                  languages.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {cityGuides.map((item) => (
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
            </div>
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-2">
                <CircleQuestionMark className="w-5 h-5 text-[#0073B1]" />
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Frequently Asked Questions About Online Counselling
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
  )
}
