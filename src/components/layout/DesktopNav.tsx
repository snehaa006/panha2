import { Link, useLocation } from 'react-router'
import { ChevronDown, ChevronRight, MessageCircle } from 'lucide-react'
import { InstagramIcon, LinkedinIcon, TwitterIcon } from '@/components/icons/BrandIcons'

const partnerLinks = [
  {
    href: '/for-organizations/corporates',
    label: 'Corporate Wellness',
    desc: 'Well-being programme for organisations',
  },
  {
    href: '/for-organizations/colleges',
    label: 'Colleges & Universities',
    desc: 'Well-being programme for schools, colleges and universities',
  },
  {
    href: '/for-organizations/schools',
    label: 'Schools',
    desc: 'Mental health support for students and teachers',
  },
  {
    href: '/for-organizations/coaching',
    label: 'Coaching Institutes',
    desc: 'Stress management for competitive exams',
  },
  {
    href: '/for-organizations/ngos',
    label: 'NGOs',
    desc: 'Partnerships for social impact and community wellness',
  },
  {
    href: '/for-organizations/partners',
    label: 'Partner With Panha',
    desc: 'Collaborate with us to expand mental health access',
  },
]
const companyLinks = [
  {
    href: '/about',
    label: 'About Panha',
    desc: 'Learn about our mission and vision',
  },
  {
    href: '/about/facts',
    label: 'Platform Facts',
    desc: 'Verified company & safety overview',
  },
  {
    href: '/team',
    label: 'Our Team',
    desc: 'Meet the people behind Panha',
  },
  {
    href: '/achievements',
    label: 'Achievements',
    desc: 'Our milestones and impact',
  },
  {
    href: '/contact-us',
    label: 'Contact Us',
    desc: 'Get in touch with our team',
  },
  {
    href: '/faq',
    label: 'FAQs',
    desc: 'Frequently asked questions',
  },
]
const supportLinks = [
  {
    href: 'https://linkedin.com/company/panhacare',
    label: 'LinkedIn',
    desc: 'Top 10 mental health startup',
    icon: LinkedinIcon,
    color: 'text-blue-600',
  },
  {
    href: 'https://instagram.com/panhacare',
    label: 'Instagram',
    desc: 'Daily mental wellness tips',
    icon: InstagramIcon,
    color: 'text-pink-600',
  },
  {
    href: 'https://quora.com/profile/panhacare',
    label: 'Quora',
    desc: 'Answering your mental health queries',
    icon: MessageCircle,
    color: 'text-red-600',
  },
  {
    href: 'https://twitter.com/panhacare',
    label: 'Twitter / X',
    desc: 'Latest updates & announcements',
    icon: TwitterIcon,
    color: 'text-slate-800',
  },
]
export function DesktopNav() {
  const pathname = useLocation().pathname || ''
  const isPartnersActive = pathname.startsWith('/for-organizations')
  const isAboutActive = companyLinks.some(
    (item) => !('external' in item && item.external) && pathname.startsWith(item.href),
  )
  return (
    <nav className="hidden md:block">
      <ul className="flex items-center gap-1 lg:gap-4">
        <li>
          <Link
            to="/"
            className={`relative px-2.5 py-1.5 text-[13px] lg:px-4 lg:py-2 lg:text-[15px] font-medium transition-all duration-300 rounded-full hover:bg-slate-50 whitespace-nowrap ${pathname === '/' ? 'text-primary bg-primary/5' : 'text-slate-600 hover:text-primary'}`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/buddies"
            className={`relative px-2.5 py-1.5 text-[13px] lg:px-4 lg:py-2 lg:text-[15px] font-medium transition-all duration-300 rounded-full hover:bg-slate-50 whitespace-nowrap ${pathname.startsWith('/buddies') ? 'text-primary bg-primary/5' : 'text-slate-600 hover:text-primary'}`}
          >
            Buddies
          </Link>
        </li>
        <li>
          <Link
            to="/therapist"
            className={`relative px-2.5 py-1.5 text-[13px] lg:px-4 lg:py-2 lg:text-[15px] font-medium transition-all duration-300 rounded-full hover:bg-slate-50 whitespace-nowrap ${pathname.startsWith('/therapist') ? 'text-primary bg-primary/5' : 'text-slate-600 hover:text-primary'}`}
          >
            Therapist
          </Link>
        </li>
        <li className="relative group">
          <Link
            to="/for-organizations"
            className={`flex items-center gap-1 px-2.5 py-1.5 text-[13px] lg:px-4 lg:py-2 lg:text-[15px] font-medium transition-all duration-300 rounded-full hover:bg-slate-50 whitespace-nowrap ${isPartnersActive ? 'text-primary bg-primary/5' : 'text-slate-600 hover:text-primary'}`}
          >
            For Partners
            <ChevronDown className="h-3.5 w-3.5 lg:h-4 lg:w-4 transition-transform duration-300 group-hover:rotate-180" />
          </Link>
          <div className="absolute left-0 top-full z-[100] mt-2 w-80 rounded-3xl border border-slate-100 bg-white shadow-2xl opacity-0 invisible translate-y-3 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-out p-3">
            <div className="mb-2 px-3 pt-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Partnerships
              </span>
            </div>
            {partnerLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="flex flex-col rounded-xl px-3 py-3 transition-colors hover:bg-slate-50 group/item"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[15px] font-medium text-slate-800">{item.label}</span>
                  <ChevronRight className="h-4 w-4 text-slate-400 transition-transform group-hover/item:translate-x-1" />
                </div>
                {item.desc && <span className="mt-1 text-xs text-slate-500 leading-snug">{item.desc}</span>}
              </Link>
            ))}
          </div>
        </li>
        <li className="relative group">
          <Link
            to="/about"
            className={`flex items-center gap-1 px-2.5 py-1.5 text-[13px] lg:px-4 lg:py-2 lg:text-[15px] font-medium transition-all duration-300 rounded-full hover:bg-slate-50 whitespace-nowrap ${isAboutActive ? 'text-primary bg-primary/5' : 'text-slate-600 hover:text-primary'}`}
          >
            About Us
            <ChevronDown className="h-3.5 w-3.5 lg:h-4 lg:w-4 transition-transform duration-300 group-hover:rotate-180" />
          </Link>
          <div className="absolute right-0 top-full z-[100] mt-2 w-[44rem] rounded-3xl border border-slate-100 bg-white shadow-2xl opacity-0 invisible translate-y-3 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 ease-out p-4">
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-4">
                <div>
                  <div className="mb-2 px-3 pt-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Company
                    </span>
                  </div>
                  {companyLinks.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="flex flex-col rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-50 group/item"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[15px] font-medium text-slate-800">{item.label}</span>
                        <ChevronRight className="h-4 w-4 text-slate-400 transition-transform group-hover/item:translate-x-1" />
                      </div>
                      {item.desc && (
                        <span className="mt-0.5 text-xs text-slate-500 leading-snug">{item.desc}</span>
                      )}
                    </Link>
                  ))}
                </div>
                <div className="-mt-1">
                  <div className="mb-1 px-3 pt-1 border-t border-slate-100/50">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      For Psychology Students
                    </span>
                  </div>
                  <div className="flex flex-col rounded-xl px-3 py-1.5 transition-colors hover:bg-slate-50">
                    <div className="flex flex-col">
                      <span className="text-[14px] font-medium text-slate-700">Panha Buddy Partner</span>
                      <span className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                        For internship and training
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 mt-2">
                      <a
                        href="https://play.google.com/store/apps/details?id=com.panhabuddy.partner"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-medium text-primary/80 hover:text-primary hover:underline transition-colors"
                      >
                        Play Store
                      </a>
                      <span className="text-slate-200 text-[10px]">|</span>
                      <a
                        href="https://apps.apple.com/in/app/panha-buddy-partner/id6785516634"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-medium text-primary/80 hover:text-primary hover:underline transition-colors"
                      >
                        App Store
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div>
                  <div className="mb-2 px-3 pt-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Panha Reach
                    </span>
                  </div>
                  {supportLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-50 group/item"
                    >
                      <item.icon className={`h-5 w-5 mt-0.5 ${item.color}`} />
                      <div className="flex flex-col">
                        <span className="text-[15px] font-medium text-slate-800 flex items-center justify-between w-full">
                          {item.label}
                        </span>
                        {item.desc && (
                          <span className="mt-0.5 text-xs text-slate-500 leading-snug">{item.desc}</span>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
                <div className="mt-2">
                  <div className="relative overflow-hidden flex flex-col gap-2 rounded-2xl p-4 bg-gradient-to-br from-blue-50/80 to-indigo-50/80 border border-blue-100/50 shadow-sm transition-all hover:shadow-md hover:border-blue-200 group/card">
                    <div className="flex flex-col relative z-10">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[16px] font-semibold text-slate-900">Panha App</span>
                        <span className="bg-primary/10 text-primary text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Recommended
                        </span>
                      </div>
                      <span className="text-[12px] text-slate-600 leading-relaxed max-w-[280px]">
                        {'Private audio & video call. Download the app now!'}
                      </span>
                    </div>
                    <div className="flex items-center mt-2 -ml-2 gap-1 relative z-10">
                      <a
                        href="https://play.google.com/store/apps/details?id=com.panhacare.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:-translate-y-0.5 transition-transform"
                      >
                        <img
                          src="/images/play-store-badge.png"
                          alt="Get it on Google Play"
                          width={135}
                          height={44}
                          className="h-[44px] w-auto object-contain"
                        />
                      </a>
                      <a
                        href="https://apps.apple.com/in/app/panha-youre-not-alone/id6788672541"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:-translate-y-0.5 transition-transform ml-1"
                      >
                        <img
                          src="/images/app-store-badge.svg"
                          alt="Download on the App Store"
                          width={120}
                          height={40}
                          className="h-[31px] w-auto object-contain"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </nav>
  )
}
