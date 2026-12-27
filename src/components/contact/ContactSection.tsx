import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { whatsappLink } from '@/lib/constants'

type ContactOption = 'corporate' | 'institute' | 'schools' | 'jobs'

const contactOptions: { id: ContactOption; label: string }[] = [
  { id: 'corporate', label: 'Corporate Partner' },
  { id: 'institute', label: 'Colleges & Institutes' },
  { id: 'schools', label: 'Schools & Coaching' },
  { id: 'jobs', label: 'Careers / Jobs' },
]

/** Wording used in the form and the WhatsApp message for each kind of organisation. */
const organizationCopy = {
  corporate: { inquiry: 'Corporate', field: 'Company', label: 'COMPANY' },
  institute: { inquiry: 'Institute', field: 'Institute', label: 'INSTITUTE' },
  schools: { inquiry: 'School/Coaching', field: 'School', label: 'SCHOOL/COACHING NAME' },
  jobs: { inquiry: '', field: '', label: '' },
} satisfies Record<ContactOption, { inquiry: string; field: string; label: string }>

const emptyForm = { firstName: '', lastName: '', email: '', company: '', phone: '', issue: '' }

export default function ContactSection() {
  const [option, setOption] = useState<ContactOption>('corporate')
  const [isSent, setIsSent] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const organizationLabel = organizationCopy[option].label

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { inquiry, field } = organizationCopy[option]
    const message = [
      'Hi Panha Team! 👋',
      '',
      `*Partnership Inquiry — ${inquiry}*`,
      '',
      `*Name:* ${form.firstName} ${form.lastName}`,
      `*Email:* ${form.email}`,
      `*Phone:* +91 ${form.phone}`,
      `*${field}:* ${form.company}`,
      '',
      '*Message:*',
      form.issue,
    ].join('\n')
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setIsSent(true)
    setForm(emptyForm)
  }

  return (
    <section className="w-full bg-white flex justify-center pb-12 pt-2 px-4 sm:px-6 md:px-6 lg:px-8">
      <div className="max-w-6xl w-full flex flex-col-reverse md:flex-row gap-6 lg:gap-12 items-start justify-center">
        <div className="w-full md:w-7/12 lg:w-1/2 max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex-shrink-0">
          <div className="w-full p-6 md:p-6 lg:p-12 flex flex-col justify-center bg-white">
            <div className="max-w-xl mx-auto w-full">
              <div className="mb-4">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">Get in Touch</h2>
              </div>
              <div className="mb-6">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                  {contactOptions.map((item) => (
                    <label
                      key={item.id}
                      className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-2.5 rounded-xl border cursor-pointer transition-all select-none text-center sm:text-left text-xs sm:text-sm ${option === item.id ? 'bg-blue-50/80 border-[#0073B1] text-[#0073B1] shadow-xs font-semibold' : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600 font-medium'}`}
                    >
                      <input
                        type="radio"
                        name="contactOption"
                        value={item.id}
                        checked={option === item.id}
                        onChange={() => {
                          setOption(item.id)
                          setIsSent(false)
                          setForm(emptyForm)
                        }}
                        className="w-4 h-4 text-[#0073B1] border-gray-300 focus:ring-[#0073B1] shrink-0"
                      />
                      <span className="text-xs sm:text-sm truncate">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="relative pt-2 min-h-[400px]">
                <AnimatePresence mode="wait">
                  {isSent ? (
                    <motion.div
                      key={'success-card'}
                      initial={{
                        opacity: 0,
                        scale: 0.95,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 25,
                      }}
                      className="flex flex-col items-center justify-center py-12 text-center w-full"
                    >
                      <div className="relative mb-8 mt-4">
                        <motion.div
                          initial={{
                            scale: 0,
                            opacity: 0,
                          }}
                          animate={{
                            scale: 1.5,
                            opacity: 0.15,
                          }}
                          transition={{
                            delay: 0.1,
                            duration: 0.8,
                            ease: 'easeOut',
                          }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 blur-xl"
                        />
                        <motion.div
                          initial={{
                            scale: 0,
                            rotate: -180,
                          }}
                          animate={{
                            scale: 1,
                            rotate: 0,
                          }}
                          transition={{
                            type: 'spring',
                            stiffness: 200,
                            damping: 20,
                          }}
                          className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-[#0073B1] to-[#8B5CF6] shadow-2xl shadow-blue-500/30"
                        >
                          <svg
                            className="h-12 w-12 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <motion.path
                              initial={{
                                pathLength: 0,
                              }}
                              animate={{
                                pathLength: 1,
                              }}
                              transition={{
                                delay: 0.4,
                                duration: 0.6,
                                ease: 'easeInOut',
                              }}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3.5}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </motion.div>
                      </div>
                      <motion.h3
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.3,
                        }}
                        className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 mb-3 tracking-tight"
                      >
                        WhatsApp Opened!
                      </motion.h3>
                      <motion.p
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.4,
                        }}
                        className="text-gray-500 max-w-sm mb-10 text-lg leading-relaxed font-medium"
                      >
                        Your message is ready to send on WhatsApp. We'll get back to you shortly! 💚
                      </motion.p>
                      <motion.button
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: 0.5,
                        }}
                        onClick={() => setIsSent(false)}
                        className="group relative px-8 py-3.5 bg-white text-gray-800 font-bold rounded-full shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_4px_15px_rgba(0,0,0,0.05)] hover:shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_8px_25px_rgba(0,0,0,0.1)] transition-all duration-300"
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          Send another
                          <svg
                            className="w-4 h-4 transition-transform group-hover:translate-x-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </span>
                      </motion.button>
                    </motion.div>
                  ) : option === 'jobs' ? (
                    <motion.div
                      key={'jobs'}
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: -10,
                      }}
                      className="flex flex-col items-center justify-center space-y-6 py-12 text-center"
                    >
                      <h3 className="text-2xl font-bold text-gray-800">Looking to join our team?</h3>
                      <p className="text-gray-600 max-w-md">
                        We are always on the lookout for passionate individuals to join us in our mission.
                        Click below to apply via our hiring form.
                      </p>
                      <a
                        href="https://linktr.ee/Panha_hiring"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-10 py-3 bg-[#0073B1] text-white font-bold rounded-full shadow-lg hover:bg-blue-600 transition-colors"
                      >
                        Apply Here
                      </a>
                    </motion.div>
                  ) : (
                    <motion.form
                      key={'b2b'}
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: -10,
                      }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex flex-col">
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                            First Name*
                          </label>
                          <input
                            type="text"
                            id="firstName"
                            aria-label="First Name"
                            name="firstName"
                            value={form.firstName}
                            onChange={handleChange}
                            required
                            className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm focus:ring-2 focus:ring-[#0073B1] outline-none"
                          />
                        </div>
                        <div className="flex flex-col">
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                            Last Name*
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            aria-label="Last Name"
                            name="lastName"
                            value={form.lastName}
                            onChange={handleChange}
                            required
                            className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm focus:ring-2 focus:ring-[#0073B1] outline-none"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="flex flex-col">
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                            Work Email*
                          </label>
                          <input
                            type="email"
                            id="workEmail"
                            aria-label="Work Email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm focus:ring-2 focus:ring-[#0073B1] outline-none"
                          />
                        </div>
                        <div className="flex flex-col">
                          <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                            {organizationLabel}*
                          </label>
                          <input
                            type="text"
                            id="company"
                            aria-label={organizationLabel}
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            required
                            className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm focus:ring-2 focus:ring-[#0073B1] outline-none"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                          Phone Number*
                        </label>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                            +91
                          </span>
                          <input
                            type="tel"
                            id="phone"
                            aria-label="Phone Number"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            required
                            className="flex-1 min-w-0 block w-full px-3 py-2 text-sm rounded-none rounded-r-md border border-gray-300 bg-transparent focus:ring-2 focus:ring-[#0073B1] outline-none"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                          What are you trying to solve for?*
                        </label>
                        <textarea
                          id="issue"
                          aria-label="What are you trying to solve for?"
                          name="issue"
                          value={form.issue}
                          onChange={handleChange}
                          required
                          rows={2}
                          placeholder="eg: need visibility into employee burnout..."
                          className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm focus:ring-2 focus:ring-[#0073B1] outline-none resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full px-8 py-3 bg-[#25D366] text-white font-bold text-sm rounded-full shadow-md hover:bg-[#1ebe5d] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white shrink-0">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.862L.057 23.868a.5.5 0 00.609.61l6.098-1.597A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.797 9.797 0 01-5.001-1.368l-.358-.214-3.722.975.993-3.63-.234-.373A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                        </svg>
                        Send on WhatsApp
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
        <div className="flex w-full md:w-5/12 lg:w-1/2 flex-col gap-6 items-center justify-center pt-0 md:pt-0 md:sticky md:top-24">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-6 md:p-6 lg:p-10 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8 tracking-tight">
              Other ways to connect
            </h3>
            <div className="space-y-8">
              <div className="group flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 bg-blue-50 text-[#0073B1] rounded-2xl flex items-center justify-center group-hover:scale-105 group-hover:bg-[#0073B1] group-hover:text-white transition-all duration-300 shadow-sm">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">Have a query?</h4>
                  <p className="text-gray-500 text-sm mb-3 leading-relaxed">
                    Reach out to our support team for any questions or assistance.
                  </p>
                  <a
                    href="mailto:support@panhacare.com"
                    className="text-[#0073B1] font-semibold hover:underline inline-flex items-center gap-1 text-sm"
                  >
                    support@panhacare.com
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="w-full h-px bg-gray-100" />
              <div className="group flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-105 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 shadow-sm">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">Partner with us</h4>
                  <p className="text-gray-500 text-sm mb-3 leading-relaxed">
                    Want to connect with us or be a part of Panha? We'd love to hear from you.
                  </p>
                  <a
                    href="mailto:support@panhacare.com"
                    className="text-purple-600 font-semibold hover:underline inline-flex items-center gap-1 text-sm"
                  >
                    support@panhacare.com
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="w-full h-px bg-gray-100" />
              <div className="group flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:scale-105 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-sm">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-1">Registered HQ</h4>
                  <p className="text-gray-500 text-sm mb-3 leading-relaxed">
                    {'New Delhi, India (100% Online Platform). Available nationwide via audio, video & chat.'}
                  </p>
                  <a
                    href="https://maps.app.goo.gl/a6armn3R1QegGba4A"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-semibold hover:underline inline-flex items-center gap-1.5 text-sm"
                  >
                    View on Google Maps
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
