import {
  ArrowRight,
  Award,
  CircleCheck,
  Clock,
  HeartHandshake,
  Lock,
  MessageCircle,
  PhoneCall,
  Quote,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react'
import { Link } from 'react-router'
import FaqAccordion from '@/components/common/FaqAccordion'
import type { LandingPageData } from '@/lib/types'

const platformStats = [
  { text: '18K+', text2: 'Community members' },
  { text: '45+', text2: 'Trained Buddies' },
  { text: '100%', text2: 'Private & confidential' },
  { text: '4.5 ★', text2: 'App rating' },
]

const recognitions = [
  { label: 'DPIIT Recognized' },
  { label: 'MSME Registered' },
  { label: 'DTU Incubated' },
  { label: 'IIM Ranchi (VLP)' },
]

export default function LandingPage({ page }: { page: LandingPageData }) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 font-sans antialiased">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF8FF] via-[#F8FCFF] to-[#FAFAFA] border-b border-sky-100/70 pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pb-20">
        <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-sky-200/35 blur-[90px]" />
        <div className="pointer-events-none absolute bottom-0 -left-16 h-72 w-72 rounded-full bg-rose-100/40 blur-[80px]" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="text-xs sm:text-sm text-slate-500 flex items-center gap-2"
            >
              <Link to="/" className="hover:text-[#0073B1] transition-colors font-medium">
                Home
              </Link>
              <span className="text-slate-300">/</span>
              <span className="text-slate-800 font-semibold">{page.breadcrumb}</span>
            </nav>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/95 border border-sky-200/80 px-3.5 py-1.5 text-xs font-semibold text-[#0073B1] shadow-2xs">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Listeners Online Now • 100% Confidential</span>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-1">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sky-200/80 px-3.5 py-1 text-xs font-bold text-[#0073B1] shadow-2xs">
                <Sparkles className="h-3.5 w-3.5" />
                {page.badge}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.15]">
                {page.title}
              </h1>
              <div
                data-aeo-answer="true"
                className="rounded-2xl bg-white/95 border border-sky-200/70 border-l-4 border-l-[#0073B1] p-4 sm:p-5 shadow-sm"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0073B1] mb-1">
                  Quick Overview
                </p>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  {page.overview}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://onelink.to/qcm5vg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0073B1] hover:bg-[#005C8E] text-white px-6 py-3.5 text-sm sm:text-[15px] font-bold shadow-lg shadow-[#0073B1]/20 hover:-translate-y-0.5 transition-all"
                >
                  <span>Talk to a Buddy Now</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/therapist"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white hover:border-[#0073B1] hover:text-[#0073B1] text-slate-800 px-6 py-3.5 text-sm sm:text-[15px] font-bold shadow-2xs transition-all"
                >
                  <Stethoscope className="h-4 w-4 text-[#0073B1]" />
                  <span>Book Counselling Session</span>
                </Link>
              </div>
              <div data-nosnippet="" className="text-xs text-slate-500 flex items-start gap-2 pt-1">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Panha provides peer support and professional counselling, not emergency crisis care. In
                  crisis, call Tele-MANAS 14416.
                </span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="pointer-events-none absolute -inset-2 rounded-[2.25rem] bg-gradient-to-tr from-sky-200/50 via-blue-100/30 to-indigo-100/40 blur-xl" />
                <div className="relative rounded-[2rem] bg-white border border-sky-100/90 p-6 sm:p-7 shadow-xl shadow-slate-200/70 space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0073B1]">
                        Two Safe Ways to Start
                      </p>
                      <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">Care Built Around You</h2>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-emerald-700 shrink-0">
                      <CircleCheck className="h-3.5 w-3.5" />
                      Verified Platform
                    </span>
                  </div>
                  <Link
                    to="/buddies"
                    className="group flex items-start gap-3.5 rounded-2xl bg-gradient-to-br from-[#F0F9FF] to-white border border-sky-100 p-4 hover:border-[#0073B1]/50 hover:shadow-md transition-all"
                  >
                    <div className="h-10 w-10 rounded-xl bg-[#0073B1] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-slate-900 group-hover:text-[#0073B1] transition-colors">
                          Peer Support (Buddies)
                        </span>
                        <span className="text-[11px] font-bold text-[#0073B1] bg-white border border-sky-200 px-2 py-0.5 rounded-full">
                          {'< 1 Min'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Talk anonymously via chat or call with trained psychology listeners. First 10 mins
                        free on the app.
                      </p>
                    </div>
                  </Link>
                  <Link
                    to="/therapist"
                    className="group flex items-start gap-3.5 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200/80 p-4 hover:border-[#0073B1]/50 hover:shadow-md transition-all"
                  >
                    <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Stethoscope className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-slate-900 group-hover:text-[#0073B1] transition-colors">
                          Qualified Counselling
                        </span>
                        <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/80 px-2 py-0.5 rounded-full">
                          1-on-1
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Book scheduled audio, video, or chat sessions with vetted psychologists across India.
                      </p>
                    </div>
                  </Link>
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    {platformStats.map((item) => (
                      <div
                        key={item.text}
                        className="rounded-xl bg-slate-50/90 border border-slate-100 px-3 py-2.5"
                      >
                        <p className="text-base font-black text-slate-900">{item.text}</p>
                        <p className="text-[11px] font-medium text-slate-500">{item.text2}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14 sm:space-y-20">
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0073B1]">
              Simple &amp; Judgment-Free
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              How Panha Works in 3 Steps
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Get immediate emotional relief or book clinical therapy—without complicated forms or waiting
              rooms.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="group relative overflow-hidden rounded-[2rem] border border-sky-100 bg-gradient-to-br from-sky-50/90 via-white to-white p-6 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <span className="pointer-events-none absolute top-4 right-6 text-5xl font-black text-slate-900/[0.04] select-none">
                01
              </span>
              <div className="w-12 h-12 rounded-2xl bg-[#0073B1]/10 text-[#0073B1] flex items-center justify-center mb-5 shadow-2xs">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Step 01</p>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Choose peer support or counselling</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Pick a trained peer listener (Buddy) for immediate anonymous venting, or select a qualified
                psychologist for structured online counselling.
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-[2rem] border border-indigo-100 bg-gradient-to-br from-indigo-50/80 via-white to-white p-6 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <span className="pointer-events-none absolute top-4 right-6 text-5xl font-black text-slate-900/[0.04] select-none">
                02
              </span>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5 shadow-2xs">
                <PhoneCall className="h-6 w-6" />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Step 02</p>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Connect privately in minutes</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Start a confidential chat or audio call on the Panha app in under a minute for peer support,
                or book a 1-on-1 chat, audio, or video slot.
              </p>
            </div>
            <div className="group relative overflow-hidden rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-emerald-50/80 via-white to-white p-6 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <span className="pointer-events-none absolute top-4 right-6 text-5xl font-black text-slate-900/[0.04] select-none">
                03
              </span>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 shadow-2xs">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Step 03</p>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Move forward at your pace</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Stay anonymous with zero judgment, switch listeners anytime for a better fit, or continue
                ongoing sessions with your chosen professional.
              </p>
            </div>
          </div>
        </section>
        <section className="space-y-6">
          {page.articles.map((article, index) => (
            <article
              key={article.heading}
              className="rounded-[2rem] border border-slate-200/80 bg-white p-6 sm:p-8 lg:p-10 shadow-xs hover:shadow-md transition-shadow space-y-5"
            >
              <div className="flex items-start gap-3.5">
                <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFF8FF] border border-sky-200 text-xs font-black text-[#0073B1]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-slate-900 tracking-tight leading-snug">
                  {article.heading}
                </h2>
              </div>
              <div className="space-y-3.5 sm:pl-11">
                {article.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {article.bullets.length > 0 && (
                  <div className="grid sm:grid-cols-2 gap-3 pt-2">
                    {article.bullets.map((bullet) => (
                      <div
                        key={bullet}
                        className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4"
                      >
                        <CircleCheck className="h-5 w-5 text-[#0073B1] shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700 leading-relaxed">{bullet}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </section>
        <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 sm:p-8 lg:p-10 shadow-sm space-y-7">
          <div className="max-w-2xl space-y-2">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0073B1]">
              Complete Transparency
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Peer Support vs Counselling on Panha
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Panha clearly separates trained peer listeners from qualified mental health professionals so you
              always know what kind of support fits your moment.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-gradient-to-br from-[#F0F9FF] to-white border border-sky-200/70 p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-extrabold text-base text-slate-900">Peer Support (Buddies)</h3>
                <span className="rounded-full bg-[#0073B1] text-white px-3 py-0.5 text-[11px] font-bold">
                  Instant Relief
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Empathetic listening from psychology students trained in active support—best when you want to
                vent anonymously right now.
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-extrabold text-base text-slate-900">Counselling (Psychologists)</h3>
                <span className="rounded-full bg-slate-900 text-white px-3 py-0.5 text-[11px] font-bold">
                  Clinical Care
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Structured therapeutic sessions with qualified psychologists and RCI-registered clinicians for
                deeper healing and treatment.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Feature</th>
                  <th className="p-4 font-bold text-sky-200">Peer Support (Buddies)</th>
                  <th className="p-4 font-bold text-indigo-200">Counselling (Professionals)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Who you talk to</td>
                  <td className="p-4 text-slate-700 leading-relaxed">
                    Psychology students trained in empathetic, active listening
                  </td>
                  <td className="p-4 text-slate-700 leading-relaxed">
                    Qualified psychologists and RCI-registered clinical professionals
                  </td>
                </tr>
                <tr className="bg-slate-50/70">
                  <td className="p-4 font-bold text-slate-900">Best suited for</td>
                  <td className="p-4 text-slate-700 leading-relaxed">
                    Everyday stress, loneliness, venting, breakups, late-night overthinking
                  </td>
                  <td className="p-4 text-slate-700 leading-relaxed">
                    Persistent anxiety, depression, trauma, burnout, structured therapy
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Wait time &amp; format</td>
                  <td className="p-4 text-slate-700 leading-relaxed">
                    Connects in under a minute via chat or audio call
                  </td>
                  <td className="p-4 text-slate-700 leading-relaxed">
                    Scheduled 1-on-1 chat, audio, or video appointments
                  </td>
                </tr>
                <tr className="bg-slate-50/70">
                  <td className="p-4 font-bold text-slate-900">Scope of care</td>
                  <td className="p-4 text-slate-700 leading-relaxed">
                    Non-clinical emotional peer support (not diagnosis or therapy)
                  </td>
                  <td className="p-4 text-slate-700 leading-relaxed">
                    Evidence-based psychological assessment and clinical counselling
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Privacy</td>
                  <td className="p-4 text-slate-700 leading-relaxed">
                    100% anonymous; your phone number is never shared
                  </td>
                  <td className="p-4 text-slate-700 leading-relaxed">
                    Strictly confidential professional consultations
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="rounded-[2rem] border border-sky-100 bg-gradient-to-br from-[#EFF8FF]/70 via-white to-white p-6 sm:p-8 lg:p-10 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0073B1]">
                Built for Real Life
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                Who This Support Helps
              </h2>
            </div>
            <Link
              to="/buddies"
              className="text-sm font-bold text-[#0073B1] hover:underline inline-flex items-center gap-1"
            >
              {'Meet Verified Buddies '}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {page.audience.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-sky-100 bg-white p-4 shadow-2xs"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0073B1]">
                  <CircleCheck className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-slate-700 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-[2rem] border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-100 px-3 py-1 text-xs font-bold text-[#0073B1]">
                <Clock className="h-3.5 w-3.5" />
                <span>Start Risk-Free</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Complimentary 10-Minute Buddy Trial
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                New users on the Panha mobile app can try a free 10-minute chat or audio session with a peer
                Buddy first, or browse transparent psychologist appointment options online before booking.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/buddies"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF8FF] hover:bg-[#0073B1] text-[#0073B1] hover:text-white px-5 py-2.5 text-sm font-bold transition-colors"
              >
                {'Browse Buddies '}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/therapist"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 hover:border-[#0073B1] text-slate-800 px-5 py-2.5 text-sm font-bold transition-colors"
              >
                {'View Counsellors '}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-slate-900 to-[#0C2D48] text-white p-6 sm:p-8 shadow-md flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-sky-200">
                <Award className="h-3.5 w-3.5" />
                <span>Trusted Across India</span>
              </div>
              <div className="flex items-start gap-3 pt-1">
                <Quote className="h-6 w-6 text-sky-300 shrink-0 mt-1" />
                <blockquote className="text-base sm:text-lg font-medium text-slate-100 leading-relaxed italic">
                  “It's a genuinely healthy and supportive space and that itself makes a big difference!”
                </blockquote>
              </div>
              <p className="text-xs text-sky-200/90 font-semibold pl-9">— Panha Community Member</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
              {recognitions.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white"
                >
                  <ShieldCheck className="h-3 w-3 text-emerald-300" />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section className="rounded-[2rem] border border-slate-200/80 bg-white p-6 sm:p-8 lg:p-10 shadow-xs space-y-6">
          <div className="space-y-1.5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0073B1]">
              Questions &amp; Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion faqs={page.faqs} />
        </section>
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Related Support Pages
            </h2>
            <Link to="/about/facts" className="text-xs sm:text-sm font-bold text-[#0073B1] hover:underline">
              Platform Facts →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {page.related.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5 hover:border-[#0073B1] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-2"
              >
                <div className="space-y-1.5">
                  <span className="font-bold text-base text-slate-900 group-hover:text-[#0073B1] transition-colors flex items-center justify-between gap-2">
                    <span>{item.title}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#0073B1] group-hover:translate-x-1 transition-all" />
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-[#082F49] to-[#005C8E] text-white p-7 sm:p-10 lg:p-12 shadow-xl">
          <div className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-sky-400/20 blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-indigo-400/20 blur-[80px]" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-bold text-sky-200">
                <Lock className="h-3.5 w-3.5" />
                Private • Judgment-Free • Always Here
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Ready to talk it out today?</h2>
              <div data-nosnippet="">
                <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed">
                  Panha provides peer support and professional counselling, not emergency crisis care. In
                  crisis, call Tele-MANAS 14416.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://play.google.com/store/apps/details?id=com.panhacare.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-sky-200 hover:text-white underline underline-offset-4"
                >
                  Google Play Store
                </a>
                <span className="text-white/30">•</span>
                <a
                  href="https://apps.apple.com/in/app/panha-youre-not-alone/id6788672541"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-sky-200 hover:text-white underline underline-offset-4"
                >
                  Apple App Store
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="https://onelink.to/qcm5vg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#0073B1] px-6 py-3.5 text-sm font-extrabold hover:bg-sky-50 shadow-lg transition-all hover:-translate-y-0.5"
              >
                <span>Talk to a Buddy Now</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/therapist"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-bold text-white transition-all"
              >
                <Users className="h-4 w-4" />
                <span>Book Counselling</span>
              </Link>
            </div>
          </div>
        </section>
        <p className="text-xs text-slate-500 text-center">
          Content reviewed by Panha Mental Wellness Editorial Team • Last updated 2026-11-25
        </p>
      </div>
    </div>
  )
}
