import {
  ArrowRight,
  Building2,
  Globe,
  Heart,
  MapPin,
  MessageSquareHeart,
  Shield,
  Smile,
  Stethoscope,
  Users,
} from 'lucide-react'
import { InstagramIcon, LinkedinIcon, TwitterIcon } from '@/components/icons/BrandIcons'
import { Link } from 'react-router'

const coreValues = [
  { label: 'Breakup & Heartbreak' },
  { label: 'Family Issues' },
  { label: 'Anxiety & Overthinking' },
  { label: 'Academic Pressure' },
  { label: 'Stress & Burnout' },
  { label: 'Low Self-Esteem' },
  { label: 'Loneliness' },
  { label: 'Depression & More...' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-slate-950 font-sans selection:bg-primary/20 pb-16 md:pb-24 text-slate-800 dark:text-slate-200">
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-rose-100/60 rounded-full blur-[80px] md:blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none dark:bg-rose-900/10" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-blue-100/60 rounded-full blur-[60px] md:blur-[80px] translate-y-1/3 -translate-x-1/4 pointer-events-none dark:bg-blue-900/10" />
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[300px] md:w-[800px] md:h-[400px] bg-amber-50/40 rounded-full blur-[80px] md:blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none dark:bg-amber-900/5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white">
              {'Everyone smiles. '}
              <br className="hidden sm:block" />
              <span className="text-primary italic font-serif">Not everyone is okay.</span>
            </h1>
            <p className="text-lg sm:text-2xl md:text-3xl text-slate-700 dark:text-slate-300 font-medium pt-1 md:pt-2">
              If no one is with you, your Buddy is here.
            </p>
            <p className="text-sm sm:text-lg md:text-xl text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto font-light px-2">
              PANHA is India's fastest peer-support network where you get a caring Buddy within minutes.
            </p>
            <div className="pt-4 md:pt-8 w-full px-4 sm:px-0 flex flex-col items-center gap-6">
              <Link to="/buddies">
                <button
                  data-slot="button"
                  className="inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-4 w-full sm:w-auto bg-primary text-white hover:bg-primary/90 rounded-full px-8 font-medium h-12 md:h-14 text-base md:text-lg shadow-xl shadow-primary/20 transition-all sm:hover:-translate-y-1"
                >
                  Need a Buddy? Book a Session
                </button>
              </Link>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-xs md:text-sm font-medium text-slate-700 dark:text-slate-300">
                <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
                <span>Be part of a 20,000+ strong community that cares</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative z-20 container mx-auto px-4 mb-20 md:mb-32">
        <div className="bg-white dark:bg-slate-900 rounded-3xl md:rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800 p-6 sm:p-10 md:p-16 max-w-4xl mx-auto text-center">
          <p className="text-base sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-medium mb-6 md:mb-10 leading-relaxed max-w-2xl mx-auto">
            Feeling overwhelmed? Breakup? Family pressure? Anxiety? Loneliness? Overthinking everything?
          </p>
          <div className="space-y-2 md:space-y-4 text-xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white font-serif">
            <p>It's okay to not be okay.</p>
            <p className="text-rose-500">It's okay to need someone.</p>
            <p>It's okay to ask for help.</p>
          </div>
        </div>
      </section>
      <div className="container mx-auto px-4 space-y-20 md:space-y-32">
        <section className="max-w-6xl mx-auto">
          <div className="text-center mb-10 md:mb-16 space-y-3 md:space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Talk to someone who truly listens
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto px-2">
              Connect with a caring Buddy, or consult a Psychologist for deeper support.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6 mb-10 md:mb-16">
            <div className="bg-rose-50/50 dark:bg-slate-900 p-6 sm:p-8 md:p-10 rounded-3xl md:rounded-[2rem] border border-rose-100 dark:border-slate-800 text-center hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl hover:shadow-rose-500/5 transition-all duration-300 md:group">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-5 md:mb-6 text-rose-500 shadow-sm md:group-hover:scale-110 transition-transform">
                <MessageSquareHeart className="w-7 h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2 md:mb-3">
                Chat Anonymously
              </h3>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                Express your feelings without revealing your identity. Safe and secure.
              </p>
            </div>
            <div className="bg-emerald-50/50 dark:bg-slate-900 p-6 sm:p-8 md:p-10 rounded-3xl md:rounded-[2rem] border border-emerald-100 dark:border-slate-800 text-center hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300 md:group">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-5 md:mb-6 text-emerald-600 shadow-sm md:group-hover:scale-110 transition-transform">
                <Smile className="w-7 h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2 md:mb-3">
                Talk to a Trained Buddy
              </h3>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                Get empathetic peer support from someone who understands what you're going through.
              </p>
            </div>
            <div className="bg-indigo-50/50 dark:bg-slate-900 p-6 sm:p-8 md:p-10 rounded-3xl md:rounded-[2rem] border border-indigo-100 dark:border-slate-800 text-center hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 md:group sm:col-span-2 md:col-span-1">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-5 md:mb-6 text-indigo-500 shadow-sm md:group-hover:scale-110 transition-transform">
                <Stethoscope className="w-7 h-7 md:w-8 md:h-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2 md:mb-3">
                Connect with Psychologists
              </h3>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-light leading-relaxed max-w-sm mx-auto md:max-w-none">
                Access professional counselling sessions for deeper clinical support and healing.
              </p>
            </div>
          </div>
          <div className="bg-slate-900 dark:bg-slate-800 rounded-3xl md:rounded-[2rem] p-6 sm:p-8 md:p-10 text-center text-white relative overflow-hidden shadow-xl dark:shadow-none">
            <div className="absolute right-0 top-0 w-48 h-48 md:w-64 md:h-64 bg-primary/20 rounded-full blur-[60px] md:blur-[80px] -translate-y-1/2 translate-x-1/3" />
            <div className="absolute left-0 bottom-0 w-48 h-48 md:w-64 md:h-64 bg-rose-500/20 rounded-full blur-[60px] md:blur-[80px] translate-y-1/2 -translate-x-1/3" />
            <div className="relative z-10 space-y-3 md:space-y-4">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-serif leading-snug">
                100% Anonymous. 100% Confidential. 100% Judgement-free.
              </h3>
              <p className="text-base sm:text-lg md:text-xl text-slate-300 font-medium">
                {'Because your feelings matter. '}
                <span className="text-primary font-bold italic">You matter.</span>
              </p>
            </div>
          </div>
        </section>
        <section className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6 md:mb-10 tracking-tight">
            We're here for you in:
          </h2>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {coreValues.map((item) => (
              <span
                key={item.label}
                className="px-4 py-2 md:px-5 md:py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium shadow-sm hover:border-primary hover:text-primary transition-colors cursor-default"
              >
                {item.label}
              </span>
            ))}
          </div>
        </section>
        <section className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl md:rounded-[2rem] p-6 sm:p-8 md:p-10 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300">
            <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/30 rounded-full flex items-center justify-center mb-5 md:mb-6 text-orange-500">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2 md:mb-4">
              Our Vision &amp; Mission
            </h3>
            <p className="text-base md:text-lg font-bold text-orange-500 mb-2">
              To Decrease Suicide Cases Across India.
            </p>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-light leading-relaxed">
              Every life is precious. Our mission is to provide the right kind of support, to the right
              person, at the right time, and at the right place for individuals aged 18–35.
            </p>
          </div>
          <div className="bg-primary text-white rounded-3xl md:rounded-[2rem] p-6 sm:p-8 md:p-10 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-white/10 rounded-full blur-[30px] md:blur-[40px]" />
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-5 md:mb-6 text-white">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-4">Special Support</h3>
              <p className="text-sm md:text-base font-medium text-blue-100 mb-2">
                Free help for anyone facing harassment or stalking.
              </p>
              <p className="text-sm md:text-base font-bold text-white">One call away. We stand with you.</p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl md:rounded-[2rem] p-6 sm:p-8 md:p-10 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300 sm:col-span-2 md:col-span-1">
            <div className="w-12 h-12 bg-teal-50 dark:bg-teal-900/30 rounded-full flex items-center justify-center mb-5 md:mb-6 text-teal-600">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2 md:mb-4">
              For Institutions
            </h3>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-light leading-relaxed max-w-sm sm:max-w-none">
              We partner with schools, colleges &amp; organizations to build mentally strong, emotionally safe
              communities.
            </p>
          </div>
        </section>
        <section className="max-w-4xl mx-auto text-center space-y-5 md:space-y-6 pt-6 md:pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-4">
            <Link to="/team" className="w-full sm:w-auto">
              <button
                data-slot="button"
                className="inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background shadow-xs dark:bg-input/30 has-[>svg]:px-4 w-full sm:w-auto border-slate-300 text-slate-700 hover:bg-slate-50 hover:text-primary rounded-full px-8 font-medium h-12 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {'Meet Our Team '}
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            </Link>
            <Link to="/achievements" className="w-full sm:w-auto">
              <button
                data-slot="button"
                className="inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap text-sm transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background shadow-xs dark:bg-input/30 has-[>svg]:px-4 w-full sm:w-auto border-slate-300 text-slate-700 hover:bg-slate-50 hover:text-primary rounded-full px-8 font-medium h-12 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Our Achievements
              </button>
            </Link>
          </div>
        </section>
        <section className="max-w-5xl mx-auto">
          <div className="bg-white dark:bg-slate-900 rounded-3xl md:rounded-[3rem] p-8 sm:p-10 md:p-16 text-center text-slate-900 dark:text-white relative overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm mx-2 sm:mx-0">
            <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-amber-50 rounded-full blur-[60px] md:blur-3xl dark:bg-amber-900/10" />
            <div className="absolute bottom-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-blue-50 rounded-full blur-[60px] md:blur-3xl dark:bg-blue-900/10" />
            <div className="relative z-10 space-y-8 md:space-y-10">
              <div className="space-y-3 md:space-y-4">
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-serif tracking-tight leading-tight">
                  You don't have to go through it alone.
                </h2>
                <p className="text-sm sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 font-light px-2 leading-relaxed max-w-2xl mx-auto">
                  One message can be the first step to feeling better. Let's make this world a better place
                  together.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 pt-2 w-full max-w-md mx-auto sm:max-w-none">
                <Link to="/therapist" className="w-full sm:w-auto">
                  <button
                    data-slot="button"
                    className="inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-4 w-full sm:w-auto bg-primary text-white hover:bg-primary/90 rounded-full px-8 font-medium text-base md:text-lg h-12 md:h-14 shadow-lg hover:shadow-xl sm:hover:-translate-y-1 transition-all"
                  >
                    {'Book a Therapy Session '}
                    <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </Link>
                <a
                  href="https://onelink.to/qcm5vg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <button
                    data-slot="button"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background shadow-xs hover:text-accent-foreground dark:bg-input/30 has-[>svg]:px-4 w-full sm:w-auto border-slate-300 text-slate-700 hover:bg-slate-50 rounded-full px-8 font-medium text-base md:text-lg h-12 md:h-14 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Talk to a Buddy
                  </button>
                </a>
              </div>
              <div className="pt-6 md:pt-10 space-y-10 md:space-y-12">
                <div className="space-y-4 md:space-y-6">
                  <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-medium px-4">
                    {'Want to become a Volunteer, Intern, or Partner? '}
                    <br className="hidden sm:block" />
                    {'DM us with '}
                    <a
                      href="https://www.instagram.com/panhacare/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-primary hover:underline"
                    >
                      "JOIN"
                    </a>
                    {' on our socials.'}
                  </p>
                  <div className="flex flex-nowrap sm:flex-wrap justify-center gap-2 sm:gap-4 max-sm:-mx-2">
                    <a
                      href="https://www.instagram.com/panhacare/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all border border-slate-100 dark:border-slate-700 group shrink-0"
                    >
                      <InstagramIcon className="w-4 h-4 md:w-5 md:h-5 text-pink-600 group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                      href="https://www.linkedin.com/company/panha/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all border border-slate-100 dark:border-slate-700 group shrink-0"
                    >
                      <LinkedinIcon className="w-4 h-4 md:w-5 md:h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                      href="https://twitter.com/panhacare"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all border border-slate-100 dark:border-slate-700 group shrink-0"
                    >
                      <TwitterIcon className="w-4 h-4 md:w-5 md:h-5 text-sky-500 group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                      href="https://www.quora.com/profile/Panha-Writes"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-[#B92B27] rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all group shrink-0"
                    >
                      <span className="icon-[simple-icons--quora] text-white w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                      href="https://medium.com/@panhawrites"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-black rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-all group shrink-0"
                    >
                      <span className="icon-[simple-icons--medium] text-white w-4 h-4 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
                    </a>
                  </div>
                  <div className="pt-2 flex justify-center">
                    <a
                      href="https://maps.app.goo.gl/a6armn3R1QegGba4A"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary hover:border-primary/50 transition-colors shadow-sm"
                    >
                      <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Find Panha on Google Maps</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-0.5 text-slate-400" />
                    </a>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-8 pt-6 border-t border-slate-200 dark:border-slate-800/60 max-w-2xl mx-auto">
                  <div className="flex flex-col items-center gap-3">
                    <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Download Panha App
                    </p>
                    <a
                      href="https://play.google.com/store/apps/details?id=com.panhacare.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 sm:gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 transition-transform duration-200 hover:scale-105 shadow-sm"
                    >
                      <div className="flex items-center justify-center shrink-0">
                        <svg
                          className="h-6 w-6 sm:h-8 sm:w-8"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M4.693 2.1c-.2.22-.32.553-.32.977v17.846c0 .424.12.757.32.977l.067.062 10.05-10.05v-.13l-10.05-10.05-.067.068z" />
                          <path d="M18.17 15.027l-3.433-3.433v-.92l3.433-3.433 3.568 2.034c1.02.58 1.02 1.53 0 2.112l-3.568 2.034a.12.12 0 0 1-.13-.024z" />
                          <path d="M18.3 9.47L14.737 13.033l-10.044-10.044c.424-.424 1.11-.476 1.823-.07L18.3 9.47z" />
                          <path d="M4.693 21.9c.713.406 1.4.354 1.823-.07l11.784-6.55-3.568-3.568-10.04 10.188z" />
                        </svg>
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-[10px] sm:text-xs font-medium leading-none text-slate-500 dark:text-slate-400 tracking-wide mb-[2px]">
                          GET IT ON
                        </span>
                        <span
                          className="text-sm sm:text-lg font-semibold leading-none text-slate-900 dark:text-white tracking-tight"
                          style={{ fontFamily: 'sans-serif' }}
                        >
                          Google Play
                        </span>
                      </div>
                    </a>
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      For Psychologists &amp; Buddies
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-3 w-full max-sm:px-2">
                      <div className="flex justify-center gap-2 sm:gap-3 w-full">
                        <a
                          href="https://play.google.com/store/apps/details?id=com.panhabuddy.partner"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 sm:gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 sm:px-4 py-2 transition-transform duration-200 hover:scale-105 shadow-sm h-12 sm:h-14"
                        >
                          <div className="flex items-center justify-center shrink-0">
                            <svg
                              className="h-5 w-5 sm:h-7 sm:w-7"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M4.693 2.1c-.2.22-.32.553-.32.977v17.846c0 .424.12.757.32.977l.067.062 10.05-10.05v-.13l-10.05-10.05-.067.068z" />
                              <path d="M18.17 15.027l-3.433-3.433v-.92l3.433-3.433 3.568 2.034c1.02.58 1.02 1.53 0 2.112l-3.568 2.034a.12.12 0 0 1-.13-.024z" />
                              <path d="M18.3 9.47L14.737 13.033l-10.044-10.044c.424-.424 1.11-.476 1.823-.07L18.3 9.47z" />
                              <path d="M4.693 21.9c.713.406 1.4.354 1.823-.07l11.784-6.55-3.568-3.568-10.04 10.188z" />
                            </svg>
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="text-[8px] sm:text-[10px] font-medium leading-none text-slate-500 dark:text-slate-400 tracking-wide mb-[2px]">
                              GET IT ON
                            </span>
                            <span
                              className="text-[11px] min-[375px]:text-xs sm:text-[15px] font-semibold leading-none text-slate-900 dark:text-white tracking-tight"
                              style={{ fontFamily: 'sans-serif' }}
                            >
                              Google Play
                            </span>
                          </div>
                        </a>
                        <a
                          href="https://apps.apple.com/in/app/panha-buddy-partner/id6785516634"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 sm:gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 sm:px-4 py-2 transition-transform duration-200 hover:scale-105 shadow-sm h-12 sm:h-14"
                        >
                          <div className="flex items-center justify-center shrink-0">
                            <svg
                              className="h-5 w-5 sm:h-7 sm:w-7 ml-0.5 text-black dark:text-white"
                              viewBox="0 0 384 512"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                            </svg>
                          </div>
                          <div className="flex flex-col text-left">
                            <span className="text-[8px] sm:text-[10px] font-medium leading-none text-slate-500 dark:text-slate-400 tracking-wide mb-[2px]">
                              Download on the
                            </span>
                            <span
                              className="text-[11px] min-[375px]:text-xs sm:text-[15px] font-semibold leading-none text-slate-900 dark:text-white tracking-tight"
                              style={{ fontFamily: 'sans-serif' }}
                            >
                              App Store
                            </span>
                          </div>
                        </a>
                      </div>
                      <a
                        href="https://buddytraining.panhacare.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2 transition-transform duration-200 hover:scale-105 shadow-sm text-sm font-semibold text-slate-900 dark:text-white h-12 sm:h-14 w-full sm:w-auto mt-2 sm:mt-0"
                      >
                        <Globe className="w-5 h-5 text-primary" />
                        Apply for Buddy
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <Link
                to="/about/facts"
                className="text-xs sm:text-sm font-semibold text-primary hover:underline"
              >
                View Official Platform Fact Sheet →
              </Link>
              <div data-nosnippet="">
                <p className="text-xs text-slate-500 max-w-2xl mx-auto">
                  Buddies are psychology students trained and vetted in active, empathetic listening (peer
                  support, not clinical diagnosis). Panha is not an emergency service — if in crisis, call
                  Tele-MANAS 14416 or 1-800-891-4416.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
