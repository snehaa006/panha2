import {
  ArrowRight,
  Award,
  CircleCheck,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router'

const quickFacts = [
  { text: '18K+', text2: 'Community Members' },
  { text: '45+', text2: 'Trained Buddies' },
  { text: '< 1 Min', text2: 'Buddy Wait Time' },
  { text: '4.5 ★', text2: 'App Rating' },
]

const companyFacts = [
  { text: 'Brand Name', text2: 'Panha (Panhacare)' },
  { text: 'Legal Entity', text2: 'PANHACARE EMOTIONAL PRIVATE LIMITED' },
  { text: 'Headquarters', text2: 'New Delhi, India (New Delhi, India)' },
  { text: 'Service Coverage', text2: 'Pan-India (Online chat, audio, and video support)' },
  {
    text: 'Summary',
    text2:
      'Panha is an Indian peer-support app that connects you to a trained listener in under a minute, with booked counselling sessions with qualified professionals.',
  },
  {
    text: 'Core Services',
    text2:
      '1) Peer Support (Buddies — psychology students trained in active listening) via anonymous audio & chat. 2) Online Counselling (qualified psychologists & RCI-registered clinical psychologists).',
  },
  { text: 'Peer Support Wait Time', text2: 'Under 1 minute on the Panha mobile app' },
  { text: 'Platform Reach', text2: '18K+ community members, 45+ trained Buddies, and 4.5 app rating' },
  {
    text: 'Recognitions & Incubation',
    text2: 'DPIIT Recognized, MSME Registered, IIM Ranchi (VLP), DTU Incubated',
  },
  { text: 'Contact & Support', text2: 'support@panhacare.com | +91 93553 43709' },
]

const pressCoverage = [
  {
    href: 'https://youtu.be/zSuFZhxdnGI?si=YYMkZyDhV3sSgE27',
    label: 'News18 Delhi NCR',
    text: 'Showcased as a student mental health startup at DTU',
  },
  {
    href: 'https://www.etvbharat.com/hi/state/service-first-innovation-program-at-dtu-ashish-sood-addressed-students-and-gave-many-important-advices-dls26091906070',
    label: 'ETV Bharat',
    text: 'Featured for non-judgmental listening & student support at DTU',
  },
  {
    href: 'https://www.youtube.com/watch?v=PPannmUEcsg',
    label: 'Delhi Report',
    text: 'Spotlight on Panha’s 24/7 anonymous safe space for students',
  },
]

export default function FactsPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 font-sans antialiased">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FF] via-[#F8FCFF] to-[#FAFAFA] border-b border-sky-100/70 pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-sky-200/35 blur-[80px]" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav className="text-xs sm:text-sm text-slate-500 flex items-center gap-2" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#0073B1] font-medium">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <Link to="/about" className="hover:text-[#0073B1] font-medium">
              About
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-800 font-semibold">Facts</span>
          </nav>
          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sky-200/80 px-3.5 py-1 text-xs font-bold text-[#0073B1] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5" />
              Verified Platform Reference
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Panha Official Fact Sheet
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Panha is an Indian peer-support app that connects you to a trained listener in under a minute,
              with booked counselling sessions with qualified professionals.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {quickFacts.map((item) => (
              <div key={item.text} className="rounded-2xl bg-white border border-sky-100 p-4 shadow-2xs">
                <p className="text-xl sm:text-2xl font-black text-[#0073B1]">{item.text}</p>
                <p className="text-xs font-semibold text-slate-600 mt-0.5">{item.text2}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <section className="rounded-[2rem] border border-slate-200/80 bg-white overflow-hidden shadow-sm">
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between gap-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              Company &amp; Clinical Standards
            </h2>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              <CircleCheck className="h-3.5 w-3.5" />
              Official Info
            </span>
          </div>
          <table className="w-full text-left border-collapse text-sm">
            <tbody className="divide-y divide-slate-100">
              {companyFacts.map((item) => (
                <tr key={item.text} className="hover:bg-slate-50/50 transition-colors">
                  <th className="p-4 sm:px-6 font-bold text-slate-900 bg-slate-50/60 w-1/3 align-top">
                    {item.text}
                  </th>
                  <td className="p-4 sm:px-6 text-slate-700 leading-relaxed">{item.text2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <div className="grid md:grid-cols-2 gap-6">
          <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 sm:p-7 space-y-4 shadow-xs">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-xl bg-sky-50 text-[#0073B1] flex items-center justify-center">
                <Smartphone className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">Official Mobile Apps</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Available nationwide on Android and iOS for anonymous peer support and booked online
              counselling.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="https://play.google.com/store/apps/details?id=com.panhacare.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0073B1] text-white px-5 py-2.5 text-sm font-bold hover:bg-[#005C8E] transition-colors shadow-sm"
              >
                <span>Google Play Store</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://apps.apple.com/in/app/panha-youre-not-alone/id6788672541"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white text-slate-800 px-5 py-2.5 text-sm font-bold hover:border-[#0073B1] hover:text-[#0073B1] transition-colors"
              >
                <span>Apple App Store</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>
          <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 sm:p-7 space-y-4 shadow-xs">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Award className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">Direct Verification</h2>
            </div>
            <div className="space-y-2.5 text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#0073B1] shrink-0" />
                <span>support@panhacare.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#0073B1] shrink-0" />
                <span>+91 93553 43709</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#0073B1] shrink-0 mt-0.5" />
                <span>New Delhi, India (New Delhi, India)</span>
              </p>
            </div>
          </section>
        </div>
        <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 sm:p-7 space-y-5 shadow-xs">
          <h2 className="text-xl font-extrabold text-slate-900">Press &amp; Media Coverage</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {pressCoverage.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 hover:bg-white hover:border-[#0073B1] hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <span className="inline-block rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-[#0073B1]">
                    {item.label}
                  </span>
                  <p className="text-sm font-semibold text-slate-800 leading-snug">{item.text}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0073B1] group-hover:underline">
                  {'View coverage '}
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </section>
        <div
          data-nosnippet=""
          className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-xs sm:text-sm text-slate-600 flex items-start gap-3"
        >
          <ShieldCheck className="h-5 w-5 text-[#0073B1] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Panha offers peer support (Buddies) and online professional counselling with qualified
            psychologists, and is not an emergency crisis service. If you are in crisis, call Tele-MANAS 14416
            or 1-800-891-4416.
          </p>
        </div>
      </div>
    </div>
  )
}
