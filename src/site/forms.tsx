import { useState, type ComponentProps, type FormEvent } from 'react'
import { ChevronDown } from 'lucide-react'
import { toast } from 'sonner'
import { button, formClass } from '@/professional/kit'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { requestDemo } from '@/lib/api'
import { whatsappLink } from '@/lib/constants'
import { Section } from './blocks'

const css = formClass

interface FieldProps extends ComponentProps<'input'> {
  label: string
  /** Shown inside the field, before what is typed. */
  prefix?: string
}

function Field({ label, prefix, ...props }: FieldProps) {
  const id = `b-${props.name}`
  return (
    <div className={css.field}>
      <Label htmlFor={id}>{label}</Label>
      <div className={css.input}>
        {prefix && <span>{prefix}</span>}
        <Input id={id} {...props} />
      </div>
    </div>
  )
}

const organizationTypes = [
  'Corporate / Startup',
  'College / University',
  'School',
  'Coaching Institute',
  'NGO',
  'Government',
  'Other',
]

const demoPromises = [
  {
    title: 'Personalized Walkthrough',
    text: 'See exactly how Panha works for your org type and size',
  },
  {
    title: 'Custom Pricing Quote',
    text: 'Get a tailored proposal with pricing based on your requirements',
  },
  { title: 'Implementation Roadmap', text: 'A step-by-step plan to launch in 7 days' },
]

/** The request for a demo on the pages for organisations. */
export function DemoForm({ type, cta }: { type: string; cta: string }) {
  const [state, setState] = useState<'open' | 'sending' | 'sent'>('open')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const answer = (name: string) => String(data.get(name) ?? '')
    setState('sending')
    try {
      await requestDemo({
        firstName: answer('contact'),
        lastName: answer('designation').trim() || 'Representative',
        email: answer('email'),
        phone: answer('phone'),
        company: answer('organization'),
        issue: `Org Type: ${answer('type')} | Size: ${answer('size')} | City: ${answer('city')} | Requirements: ${answer('requirements')}`,
      })
      setState('sent')
      toast.success('Thank you! Our team will contact you within 24 hours.')
    } catch {
      setState('open')
      toast.error('Something went wrong. Please try again.')
    }
  }

  return (
    <Section
      id="book-demo"
      isSplit
      title="Book a Free Demo Call"
      label="Get Started Today"
      text="See Panha in action. Our team will show you a live walkthrough of the platform and build a custom plan for your organization — at no cost."
    >
      <div className="b-demo">
        <ul>
          {demoPromises.map((promise) => (
            <li key={promise.title}>
              <h3>{promise.title}</h3>
              <p>{promise.text}</p>
            </li>
          ))}
          <li>
            <h3>Within 24 Hours</h3>
            <p>
              Response Time
              <br />
              Monday – Saturday, 9 AM – 7 PM IST
            </p>
          </li>
        </ul>
        {state === 'sent' ? (
          <div className="b-sent" role="status">
            <h3>Demo Booked!</h3>
            <p>
              Our partnerships team will reach out to you within 24 hours to schedule your personalized demo.
            </p>
          </div>
        ) : (
          <form className={css.form} onSubmit={handleSubmit}>
            <h3 className={css.full}>Request a Demo</h3>
            <Field label="Organization Name *" name="organization" required placeholder="Acme Corp" />
            <div className={css.field}>
              <Label htmlFor="b-type">Organization Type *</Label>
              <div className="b-select">
                <select id="b-type" name="type" defaultValue={type}>
                  {organizationTypes.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown size="1.125rem" />
              </div>
            </div>
            <Field label="No. of Employees / Students" name="size" placeholder="e.g. 500" />
            <Field label="City *" name="city" required placeholder="New Delhi" />
            <Field label="Contact Person *" name="contact" required placeholder="Priya Sharma" />
            <Field label="Designation" name="designation" placeholder="HR Manager" />
            <Field label="Phone *" name="phone" type="tel" required placeholder="9876543210" prefix="+91" />
            <Field label="Work Email *" name="email" type="email" required placeholder="priya@company.com" />
            <div className={`${css.field} ${css.full}`}>
              <Label htmlFor="b-requirements">What are you looking to solve?</Label>
              <Textarea
                id="b-requirements"
                name="requirements"
                rows={3}
                placeholder="e.g. We need anonymous counselling support for 800 employees across 3 cities..."
              />
            </div>
            <Button type="submit" className={`${button.main} ${css.full}`} disabled={state === 'sending'}>
              {state === 'sending' ? 'Submitting...' : cta}
            </Button>
            <small className={css.full}>
              Your information is 100% confidential. We never share your data.
            </small>
          </form>
        )}
      </div>
    </Section>
  )
}

const inquiries = [
  { label: 'Corporate Partner', kind: 'Corporate', field: 'Company', fieldLabel: 'COMPANY' },
  { label: 'Colleges & Institutes', kind: 'Institute', field: 'Institute', fieldLabel: 'INSTITUTE' },
  {
    label: 'Schools & Coaching',
    kind: 'School/Coaching',
    field: 'School',
    fieldLabel: 'SCHOOL/COACHING NAME',
  },
  { label: 'Careers / Jobs' },
]

/** The form on the contact page. It writes a WhatsApp message to the Panha team. */
export function InquiryForm() {
  const [topic, setTopic] = useState(inquiries[0].label)
  const [isSent, setIsSent] = useState(false)
  const inquiry = inquiries.find((option) => option.label === topic) ?? inquiries[0]

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const answer = (name: string) => String(data.get(name) ?? '')
    const message = [
      'Hi Panha Team! 👋',
      '',
      `*Partnership Inquiry — ${inquiry.kind}*`,
      '',
      `*Name:* ${answer('firstName')} ${answer('lastName')}`,
      `*Email:* ${answer('email')}`,
      `*Phone:* +91 ${answer('phone')}`,
      `*${inquiry.field}:* ${answer('company')}`,
      '',
      '*Message:*',
      answer('issue'),
    ].join('\n')
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setIsSent(true)
  }

  return (
    <div className={css.form}>
      <RadioGroup
        value={topic}
        onValueChange={(value) => {
          setTopic(value)
          setIsSent(false)
        }}
        aria-label="Get in Touch"
        className={css.topics}
      >
        {inquiries.map((option, index) => (
          <div key={option.label}>
            <RadioGroupItem id={`b-topic-${index}`} value={option.label} className="peer sr-only" />
            <Label htmlFor={`b-topic-${index}`}>{option.label}</Label>
          </div>
        ))}
      </RadioGroup>
      {isSent ? (
        <div className={`b-sent ${css.full}`} role="status">
          <h3>WhatsApp Opened!</h3>
          <p>Your message is ready to send on WhatsApp. We'll get back to you shortly!</p>
          <Button className={button.main} onClick={() => setIsSent(false)}>
            Send another
          </Button>
        </div>
      ) : inquiry.kind ? (
        <form key={topic} className={`b-inquiry ${css.full}`} onSubmit={handleSubmit}>
          <Field label="First Name*" name="firstName" autoComplete="given-name" required />
          <Field label="Last Name*" name="lastName" autoComplete="family-name" required />
          <Field label="Work Email*" name="email" type="email" autoComplete="email" required />
          <Field label={`${inquiry.fieldLabel}*`} name="company" autoComplete="organization" required />
          <div className={css.full}>
            <Field
              label="Phone Number*"
              name="phone"
              type="tel"
              autoComplete="tel-national"
              prefix="+91"
              required
            />
          </div>
          <div className={`${css.field} ${css.full}`}>
            <Label htmlFor="b-issue">What are you trying to solve for?*</Label>
            <Textarea
              id="b-issue"
              name="issue"
              rows={3}
              required
              placeholder="eg: need visibility into employee burnout..."
            />
          </div>
          <Button type="submit" className={`${button.main} ${css.full}`}>
            Send on WhatsApp
          </Button>
        </form>
      ) : (
        <div className={`b-sent ${css.full}`}>
          <h3>Looking to join our team?</h3>
          <p>
            We are always on the lookout for passionate individuals to join us in our mission. Click below to
            apply via our hiring form.
          </p>
          <Button asChild className={button.main}>
            <a href="https://linktr.ee/Panha_hiring" target="_blank" rel="noopener noreferrer">
              Apply Here
            </a>
          </Button>
        </div>
      )}
    </div>
  )
}
