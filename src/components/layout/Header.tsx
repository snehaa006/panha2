import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'
import { DesktopNav } from '@/components/layout/DesktopNav'
import { APP_DOWNLOAD_URL } from '@/lib/constants'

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
const aboutLinks = [
  {
    href: '/about',
    label: 'About Panha',
    desc: 'Learn about our mission and vision',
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

function MobileAccordion({ title, children }: { title: string; children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="flex flex-col border-b border-slate-100 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-3 py-3.5 hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[15px] text-slate-700">{title}</span>
        </div>
        <ChevronDown
          size={20}
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#0073B1]' : 'text-slate-400'}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: 'auto',
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            className="overflow-hidden"
          >
            <div className="pb-3 pt-1 px-3 flex flex-col">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-all duration-300">
        <div className="flex h-[64px] md:h-[72px] w-full items-center justify-between px-4 md:px-6 lg:px-12">
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="flex w-[10rem] md:w-auto lg:w-[14rem] items-center gap-2.5 transition-all duration-300 hover:opacity-80 hover:scale-105 origin-left"
            >
              <img
                src="/logo-light.svg"
                width={36}
                height={40}
                alt="Panha logo"
                className="h-8 md:h-9 w-auto shrink-0 object-contain"
              />
              <span className="text-primary text-2xl font-extrabold md:text-3xl tracking-tight">Panha</span>
            </Link>
          </div>
          <div className="flex items-center gap-3 md:hidden">
            <a
              href={APP_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0073B1] hover:bg-[#005C8E] text-white px-4 py-1.5 text-sm min-[375px]:px-6 min-[375px]:py-2 rounded-full min-[375px]:text-[15px] font-extrabold transition-colors shadow-sm cursor-pointer inline-flex items-center justify-center"
            >
              Download
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors active:scale-95"
            >
              {isMenuOpen ? <X size={30} strokeWidth={2.5} /> : <Menu size={30} strokeWidth={2.5} />}
            </button>
          </div>
          <DesktopNav />
          <div className="hidden md:flex w-auto lg:w-[14rem] justify-end items-center gap-2 lg:gap-4">
            <a
              href={APP_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0073B1] hover:bg-[#005C8E] text-white px-5 py-2 md:text-sm lg:px-8 lg:py-2.5 lg:text-base rounded-full font-extrabold shadow-md shadow-[#0073B1]/20 hover:shadow-lg hover:shadow-[#0073B1]/30 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer tracking-wide inline-flex items-center justify-center whitespace-nowrap"
            >
              Download
            </a>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 top-[64px] bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{
                x: '100%',
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: '100%',
              }}
              transition={{
                type: 'spring',
                damping: 25,
                stiffness: 200,
              }}
              className="fixed top-[64px] right-0 bottom-0 w-[85vw] max-w-[320px] bg-white z-40 flex flex-col shadow-2xl md:hidden"
            >
              <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-none">
                <div className="flex flex-col gap-1 mb-6 pb-4">
                  <Link
                    to="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center px-3 py-3.5 border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-semibold text-[15px] text-slate-700">Home</span>
                  </Link>
                  <Link
                    to="/buddies"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center px-3 py-3.5 border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-semibold text-[15px] text-slate-700">Buddy</span>
                  </Link>
                  <Link
                    to="/therapist"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center px-3 py-3.5 border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-semibold text-[15px] text-slate-700">Therapist</span>
                  </Link>
                  <MobileAccordion title="For Partners">
                    {partnerLinks.map((item, index) => (
                      <Link
                        key={index}
                        to={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center justify-between py-3.5 px-3 rounded-xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex flex-col pr-4">
                          <span className="text-[14px] font-semibold text-slate-700 group-hover:text-[#0073B1] transition-colors">
                            {item.label}
                          </span>
                          {item.desc && (
                            <span className="text-[12px] text-slate-500 mt-0.5 leading-tight">
                              {item.desc}
                            </span>
                          )}
                        </div>
                        <ChevronRight className="h-4 w-4 text-[#0073B1] shrink-0" />
                      </Link>
                    ))}
                  </MobileAccordion>
                  <MobileAccordion title="About Us">
                    {aboutLinks.map((item, index) => (
                      <Link
                        key={index}
                        to={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center justify-between py-3.5 px-3 rounded-xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex flex-col pr-4">
                          <span className="text-[14px] font-semibold text-slate-700 group-hover:text-[#0073B1] transition-colors">
                            {item.label}
                          </span>
                          {item.desc && (
                            <span className="text-[12px] text-slate-500 mt-0.5 leading-tight">
                              {item.desc}
                            </span>
                          )}
                        </div>
                        <ChevronRight className="h-4 w-4 text-[#0073B1] shrink-0" />
                      </Link>
                    ))}
                  </MobileAccordion>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
