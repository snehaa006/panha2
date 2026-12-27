import { useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Building2, ChevronDown, LoaderCircle, MapPin, Users } from 'lucide-react'
import { toast } from 'sonner'
import { requestDemo } from '@/lib/api'

export { Building2 }
const organizationTypes = [
  'Corporate / Startup',
  'College / University',
  'School',
  'Coaching Institute',
  'NGO',
  'Government',
  'Other',
]
interface DemoRequestFormProps {
  orgTypeDefault?: string
  ctaLabel?: string
  formId?: string
}

export function DemoRequestForm({
  orgTypeDefault = 'Corporate / Startup',
  ctaLabel = 'Book Free Demo →',
  formId = 'b2b-book-demo',
}: DemoRequestFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [form, setForm] = useState({
    orgName: '',
    orgType: orgTypeDefault,
    size: '',
    city: '',
    firstName: '',
    designation: '',
    phone: '',
    email: '',
    requirements: '',
  })
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      await requestDemo({
        firstName: form.firstName,
        lastName: form.designation.trim() || 'Representative',
        email: form.email,
        phone: form.phone,
        company: form.orgName,
        issue: `Org Type: ${form.orgType} | Size: ${form.size} | City: ${form.city} | Requirements: ${form.requirements}`,
      })
      setIsSubmitted(true)
      toast.success('Thank you! Our team will contact you within 24 hours.')
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground/60 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20'
  return (
    <section
      id="book-demo"
      className="w-full bg-gradient-to-br from-blue-50/70 via-white to-yellow-50/30 py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-stretch gap-12 lg:flex-row">
          <div className="flex flex-1 flex-col justify-center gap-8">
            <div>
              <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                Get Started Today
              </span>
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                {'Book a Free '}
                <span className="text-primary italic">Demo Call</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                See Panha in action. Our team will show you a live walkthrough of the platform and build a
                custom plan for your organization — at no cost.
              </p>
            </div>
            <div className="space-y-4">
              {[
                {
                  icon: <Users className="h-5 w-5 text-primary" />,
                  title: 'Personalized Walkthrough',
                  desc: 'See exactly how Panha works for your org type and size',
                },
                {
                  icon: <Building2 className="h-5 w-5 text-primary" />,
                  title: 'Custom Pricing Quote',
                  desc: 'Get a tailored proposal with pricing based on your requirements',
                },
                {
                  icon: <MapPin className="h-5 w-5 text-primary" />,
                  title: 'Implementation Roadmap',
                  desc: 'A step-by-step plan to launch in 7 days',
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-semibold">{item.title}</div>
                    <div className="text-sm text-muted-foreground">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="mb-1 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Response Time
              </div>
              <div className="text-2xl font-bold text-primary">Within 24 Hours</div>
              <p className="mt-1 text-sm text-muted-foreground">Monday – Saturday, 9 AM – 7 PM IST</p>
            </div>
          </div>
          <div className="w-full lg:w-[520px]">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key={'success'}
                  initial={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-green-200 bg-green-50 p-12 text-center h-full min-h-[400px]"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">
                    ✅
                  </div>
                  <h3 className="text-2xl font-bold text-green-800">Demo Booked!</h3>
                  <p className="text-green-700">
                    Our partnerships team will reach out to you within 24 hours to schedule your personalized
                    demo.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key={'form'}
                  initial={{
                    opacity: 0,
                    y: 16,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  onSubmit={handleSubmit}
                  id={formId}
                  className="rounded-2xl border border-border bg-card p-8 shadow-xl"
                >
                  <h3 className="mb-6 text-xl font-bold">Request a Demo</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Organization Name *
                        </label>
                        <input
                          name="orgName"
                          value={form.orgName}
                          onChange={handleChange}
                          required
                          placeholder="Acme Corp"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Organization Type *
                        </label>
                        <div className="relative">
                          <select
                            name="orgType"
                            value={form.orgType}
                            onChange={handleChange}
                            required
                            className={`${inputClass} appearance-none pr-8`}
                          >
                            {organizationTypes.map((item) => (
                              <option key={item} value={item}>
                                {item}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          No. of Employees / Students
                        </label>
                        <input
                          name="size"
                          value={form.size}
                          onChange={handleChange}
                          placeholder="e.g. 500"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          City *
                        </label>
                        <input
                          name="city"
                          value={form.city}
                          onChange={handleChange}
                          required
                          placeholder="New Delhi"
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Contact Person *
                        </label>
                        <input
                          name="firstName"
                          value={form.firstName}
                          onChange={handleChange}
                          required
                          placeholder="Priya Sharma"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Designation
                        </label>
                        <input
                          name="designation"
                          value={form.designation}
                          onChange={handleChange}
                          placeholder="HR Manager"
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Phone *
                        </label>
                        <div className="flex">
                          <span className="inline-flex items-center rounded-l-xl border border-r-0 border-border bg-muted px-3 text-sm text-muted-foreground">
                            +91
                          </span>
                          <input
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            required
                            placeholder="9876543210"
                            className="min-w-0 flex-1 rounded-r-xl border border-border bg-background px-3 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="priya@company.com"
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        What are you looking to solve?
                      </label>
                      <textarea
                        name="requirements"
                        value={form.requirements}
                        onChange={handleChange}
                        rows={3}
                        placeholder="e.g. We need anonymous counselling support for 800 employees across 3 cities..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-base font-bold text-white shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-[1.02] hover:bg-primary/90 disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <LoaderCircle className="h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        ctaLabel
                      )}
                    </button>
                    <p className="text-center text-xs text-muted-foreground">
                      🔒 Your information is 100% confidential. We never share your data.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
