import type { ComponentProps } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { sendOnWhatsApp } from '@/lib/home-forms'
import SiteLink from '@/shared/SiteLink'
import { contact } from '@/shared/content'

function Field({ label, prefix, ...props }: ComponentProps<'input'> & { label: string; prefix?: string }) {
  const id = `pr-${props.name}`
  return (
    <div className="pr-field">
      <Label htmlFor={id}>{label}</Label>
      <div className="pr-input">
        {prefix && <span>{prefix}</span>}
        <Input id={id} required {...props} />
      </div>
    </div>
  )
}

export default function Contact() {
  const { fields } = contact
  return (
    <section className="pr-section pr-wrap pr-contact">
      <div>
        <h2>{contact.title}</h2>
        <h3>{contact.waysTitle}</h3>
        <ul className="pr-ways">
          {contact.ways.map((way) => (
            <li key={way.title}>
              <h4>{way.title}</h4>
              <p>{way.text}</p>
              <SiteLink className="pr-link" href={way.link.href}>
                {way.link.label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
      <form className="pr-form" onSubmit={sendOnWhatsApp}>
        <RadioGroup
          name="topic"
          defaultValue={contact.topics[0]}
          aria-label={contact.title}
          className="pr-topics"
        >
          {contact.topics.map((topic, index) => (
            <div key={topic}>
              <RadioGroupItem id={`pr-topic-${index}`} value={topic} className="peer sr-only" />
              <Label htmlFor={`pr-topic-${index}`}>{topic}</Label>
            </div>
          ))}
        </RadioGroup>
        <Field label={fields.firstName} name="firstName" autoComplete="given-name" />
        <Field label={fields.lastName} name="lastName" autoComplete="family-name" />
        <Field label={fields.email} name="email" type="email" autoComplete="email" />
        <Field label={fields.company} name="company" autoComplete="organization" />
        <div className="pr-full">
          <Field
            label={fields.phone}
            name="phone"
            type="tel"
            autoComplete="tel-national"
            prefix={contact.phonePrefix}
          />
        </div>
        <div className="pr-field pr-full">
          <Label htmlFor="pr-issue">{fields.issue}</Label>
          <Textarea id="pr-issue" name="issue" rows={4} required placeholder={contact.issuePlaceholder} />
        </div>
        <Button type="submit" className="pr-btn pr-full">
          {contact.submit}
        </Button>
      </form>
    </section>
  )
}
