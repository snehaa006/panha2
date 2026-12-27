import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { toast } from 'sonner'
import { subscribeToNewsletter } from '@/lib/api'
import { Button } from '@/components/ui/button'

function SocialLinks() {
  return (
    <div className="flex gap-3">
      <a
        title="X (Twitter)"
        href="https://twitter.com/panhacare"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-black hover:opacity-80 transition-opacity duration-200 shadow-md"
      >
        <span className="icon-[simple-icons--x] h-4 w-4 text-white" />
      </a>
      <a
        title="Instagram"
        href="https://www.instagram.com/panhacare/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-full hover:opacity-80 transition-opacity duration-200 shadow-md"
        style={{
          background:
            'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
        }}
      >
        <span className="icon-[simple-icons--instagram] h-5 w-5 text-white" />
      </a>
      <a
        title="Quora"
        href="https://www.quora.com/profile/Panha-Writes"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B92B27] hover:opacity-80 transition-opacity duration-200 shadow-md"
      >
        <span className="icon-[simple-icons--quora] h-5 w-5 text-white" />
      </a>
      <a
        title="Medium"
        href="https://medium.com/@panhawrites"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-black hover:opacity-80 transition-opacity duration-200 shadow-md"
      >
        <span className="icon-[simple-icons--medium] h-5 w-5 text-white" />
      </a>
    </div>
  )
}

const FooterColumn = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <h3 className="mb-4 text-lg font-semibold text-white">{title}</h3>
    <div>{children}</div>
  </div>
)
export default function Footer() {
  const pathname = useLocation().pathname
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email) {
      toast.error('Please enter your email.')
      return
    }
    setIsSubmitting(true)
    try {
      await subscribeToNewsletter(email)
      setIsSubscribed(true)
      setEmail('')
    } catch {
      toast.error('Failed to subscribe. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 px-4 pt-16 pb-8 text-white sm:px-6 lg:px-8">
      <div data-nosnippet="" className="mx-auto max-w-7xl">
        <div className="mb-8 lg:mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
                <img
                  src="/logo-light.svg"
                  width={36}
                  height={40}
                  alt="Panha logo"
                  className="h-8 md:h-9 w-auto shrink-0 object-contain"
                  loading="lazy"
                />
                <h2 className="text-primary text-3xl font-bold">Panha</h2>
              </Link>
            </div>
            <p className="mb-6 text-base leading-relaxed text-gray-300 sm:text-lg">
              Join our newsletter to stay up to date on feedback and releases.
            </p>
            <div className="space-y-3 min-h-[100px]">
              <label htmlFor="email" className="block text-sm text-gray-300">
                Enter your email
              </label>
              <AnimatePresence mode="wait">
                {isSubscribed ? (
                  <motion.div
                    key={'success'}
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                      y: 5,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                    }}
                    className="flex h-12 w-full items-center justify-center rounded-lg relative overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md shadow-inner"
                  >
                    <motion.div
                      initial={{
                        opacity: 0,
                        rotate: -90,
                        scale: 0.5,
                      }}
                      animate={{
                        opacity: 1,
                        rotate: 0,
                        scale: 1,
                      }}
                      transition={{
                        type: 'spring',
                        duration: 0.8,
                        bounce: 0.5,
                      }}
                      className="mr-3 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-violet-500 to-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.5)]"
                    >
                      <svg
                        className="h-3.5 w-3.5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <motion.path
                          initial={{
                            pathLength: 0,
                          }}
                          animate={{
                            pathLength: 1,
                          }}
                          transition={{
                            delay: 0.2,
                            duration: 0.4,
                            ease: 'easeOut',
                          }}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </motion.div>
                    <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-200 to-fuchsia-200 tracking-wide">
                      Welcome to the club!
                    </span>
                  </motion.div>
                ) : (
                  <motion.form
                    key={'form'}
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    exit={{
                      opacity: 0,
                    }}
                    onSubmit={handleSubscribe}
                    className="flex flex-col gap-3 sm:flex-row"
                  >
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="focus:ring-primary h-12 w-full rounded-lg border border-gray-600 bg-gray-700 px-4 py-3 text-white placeholder-gray-400 transition-all duration-200 focus:border-transparent focus:ring-2 focus:outline-none sm:flex-1"
                      placeholder="your@email.com"
                    />
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-primary hover:bg-primary/90 h-12 rounded-lg px-6 py-3 font-medium text-white transition-colors duration-200 disabled:opacity-50"
                    >
                      {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
              <p className="text-xs text-gray-400">
                By subscribing, you agree to receive communications from us. We never share your data.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 lg:gap-8 lg:col-span-3 lg:grid-cols-3 w-full">
            <FooterColumn title="Support">
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://forms.gle/NX6RaWR4aWtC1cbG8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary text-gray-300 transition-colors duration-200"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <Link
                    to="/terms-and-conditions"
                    className="hover:text-primary text-gray-300 transition-colors duration-200"
                  >
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy-policy"
                    className="hover:text-primary text-gray-300 transition-colors duration-200"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </FooterColumn>
            <FooterColumn title="Information">
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/about"
                    className="hover:text-primary text-gray-300 transition-colors duration-200"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about/facts"
                    className="hover:text-primary text-gray-300 transition-colors duration-200"
                  >
                    Fact Sheet
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    className="hover:text-primary text-gray-300 transition-colors duration-200"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact-us"
                    className="hover:text-primary text-gray-300 transition-colors duration-200"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-primary text-gray-300 transition-colors duration-200">
                    FAQ
                  </Link>
                </li>
              </ul>
            </FooterColumn>
            <div className="col-span-2 lg:col-span-1">
              <FooterColumn title="Panha Services">
                <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-3">
                  <li>
                    <Link
                      to="/therapist"
                      className="hover:text-primary text-gray-300 transition-colors duration-200"
                    >
                      {'Counsellors & Psychologists'}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/buddies"
                      className="hover:text-primary text-gray-300 transition-colors duration-200"
                    >
                      Talk to a Buddy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/for-organizations"
                      className="hover:text-primary text-gray-300 transition-colors duration-200"
                    >
                      For Organizations
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/blog"
                      className="hover:text-primary text-gray-300 transition-colors duration-200"
                    >
                      {'Blog & Guides'}
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://buddytraining.panhacare.com"
                      className="hover:text-primary text-gray-300 transition-colors duration-200 leading-tight block"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Join Buddy Training
                    </a>
                  </li>
                </ul>
              </FooterColumn>
            </div>
          </div>
        </div>
        <div className="mb-8 border-t border-gray-700/80 pt-7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              {'Blog & Support Guides'}
            </h3>
            <Link to="/blog" className="text-xs font-semibold text-primary hover:underline">
              Explore all 20+ guides on Panha Blog →
            </Link>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-6 gap-y-2.5 text-sm">
            <li>
              <Link to="/blog" className="hover:text-primary text-gray-300 transition-colors duration-200">
                {'Therapy & Campus Q&A'}
              </Link>
            </li>
            <li>
              <Link
                to="/online-counselling-india"
                className="hover:text-primary text-gray-300 transition-colors duration-200"
              >
                Online Counselling India
              </Link>
            </li>
            <li>
              <Link
                to="/counselling-in-delhi"
                className="hover:text-primary text-gray-300 transition-colors duration-200"
              >
                Counselling in Delhi NCR
              </Link>
            </li>
            <li>
              <Link
                to="/student-counselling"
                className="hover:text-primary text-gray-300 transition-colors duration-200"
              >
                Student Counselling
              </Link>
            </li>
            <li>
              <Link
                to="/anxiety-support"
                className="hover:text-primary text-gray-300 transition-colors duration-200"
              >
                Anxiety Support
              </Link>
            </li>
            <li>
              <Link
                to="/peer-support-vs-therapy"
                className="hover:text-primary text-gray-300 transition-colors duration-200"
              >
                Peer Support vs Therapy
              </Link>
            </li>
          </ul>
        </div>
        <div className="mb-8 border-t border-gray-700 pt-6 lg:pt-8">
          <div className="flex flex-col gap-6 lg:flex-row items-center lg:items-start justify-between">
            <div className="w-full lg:w-auto flex items-start md:items-center justify-between md:justify-start">
              <div className="flex flex-col items-center md:items-start w-full md:w-auto">
                <h4 className="mb-3.5 text-xs sm:text-sm font-semibold text-gray-400 text-center md:text-left whitespace-nowrap">
                  Panha App
                </h4>
                <div className="flex flex-row justify-center md:justify-start gap-3 sm:gap-4 w-full md:w-auto">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.panhacare.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 sm:gap-2.5 rounded-lg sm:rounded-xl border border-gray-300 bg-white px-3.5 sm:px-4 py-2 sm:py-2.5 transition-transform duration-200 hover:scale-105 justify-center md:justify-start shadow-sm"
                  >
                    <div className="flex items-center justify-center shrink-0">
                      <svg
                        className="h-6 w-6 sm:h-7 sm:w-7"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4.693 2.1c-.2.22-.32.553-.32.977v17.846c0 .424.12.757.32.977l.067.062 10.05-10.05v-.13l-10.05-10.05-.067.068z"
                          fill="#00E676"
                        />
                        <path
                          d="M18.17 15.027l-3.433-3.433v-.92l3.433-3.433 3.568 2.034c1.02.58 1.02 1.53 0 2.112l-3.568 2.034a.12.12 0 0 1-.13-.024z"
                          fill="#FFC800"
                        />
                        <path
                          d="M18.3 9.47L14.737 13.033l-10.044-10.044c.424-.424 1.11-.476 1.823-.07L18.3 9.47z"
                          fill="#FF3A44"
                        />
                        <path
                          d="M4.693 21.9c.713.406 1.4.354 1.823-.07l11.784-6.55-3.568-3.568-10.04 10.188z"
                          fill="#00C1FF"
                        />
                      </svg>
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[8.5px] sm:text-[10px] font-medium leading-none text-slate-800 tracking-wide mb-[3px]">
                        GET IT ON
                      </span>
                      <span
                        className="text-[14px] sm:text-[17px] font-bold leading-none text-slate-900 tracking-tight"
                        style={{
                          fontFamily: 'sans-serif',
                        }}
                      >
                        Google Play
                      </span>
                    </div>
                  </a>
                  <a
                    href="https://apps.apple.com/in/app/panha-youre-not-alone/id6788672541"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 sm:gap-2.5 rounded-lg sm:rounded-xl border border-gray-300 bg-white px-3.5 sm:px-4 py-2 sm:py-2.5 transition-transform duration-200 hover:scale-105 justify-center md:justify-start shadow-sm"
                  >
                    <div className="flex items-center justify-center shrink-0">
                      <svg
                        className="h-5 w-5 sm:h-6 sm:w-6 ml-0.5 text-black"
                        viewBox="0 0 384 512"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                      </svg>
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[8.5px] sm:text-[10px] font-medium leading-none text-slate-800 tracking-wide mb-[3px]">
                        Download on the
                      </span>
                      <span
                        className="text-[14px] sm:text-[17px] font-bold leading-none text-slate-900 tracking-tight"
                        style={{
                          fontFamily: 'sans-serif',
                        }}
                      >
                        App Store
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-auto flex justify-center lg:justify-end mt-4 lg:mt-0">
              <div className="flex flex-row items-center justify-center lg:justify-end gap-2 text-center lg:text-right">
                <span className="text-sm text-gray-400">Email us:</span>
                <a
                  href="mailto:info@panhacare.com"
                  className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium"
                >
                  info@panhacare.com
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 space-y-5">
          {pathname === '/about' && (
            <div
              data-nosnippet=""
              className="rounded-xl border border-gray-700/80 bg-gray-800/60 px-4 py-3 text-xs sm:text-sm text-gray-300 leading-relaxed"
            >
              <p className="font-medium text-gray-200">
                Panha offers peer support (Buddies) and online professional counselling with qualified
                psychologists, and is not an emergency crisis service. If you are in crisis, call Tele-MANAS
                14416 or 1-800-891-4416.
              </p>
              <p className="mt-1.5 text-xs text-gray-400">{'Registered Office: '}New Delhi, India</p>
            </div>
          )}
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div className="text-center lg:text-left">
              <p className="text-xs sm:text-sm text-gray-400">
                {'© '}
                {new Date().getFullYear()}
                {' Panha™ | PANHACARE™ EMOTIONAL PRIVATE LIMITED. All rights reserved.'}
              </p>
            </div>
            <div className="flex flex-row items-center gap-2 sm:gap-4 w-full lg:w-auto justify-center lg:justify-end max-sm:flex-nowrap">
              <a href="https://www.linkedin.com/company/panha/" className="shrink-0">
                <div className="flex items-center gap-2 sm:gap-3 rounded-lg border border-gray-600 bg-gray-800/50 p-2 sm:p-2.5 transition-colors duration-200 hover:bg-gray-700/50">
                  <span className="icon-[bi--linkedin] text-primary h-6 w-6 sm:h-8 sm:w-8 shrink-0" />
                  <div className="leading-tight">
                    <span className="block text-[9px] font-light text-gray-300 sm:text-xs tracking-wider">
                      FIND IT ON THE
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white whitespace-nowrap">
                      Top 10 on LinkedIn
                    </span>
                  </div>
                </div>
              </a>
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
