import type { FormEvent } from 'react'
import { toast } from 'sonner'
import { contact } from '@/shared/content'
import { subscribeToNewsletter } from './api'
import { whatsappLink } from './constants'

/** Turns the contact form into a WhatsApp message to the Panha team. */
export function sendOnWhatsApp(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const { fields, phonePrefix } = contact
  const data = new FormData(event.currentTarget)
  const answer = (name: string) => String(data.get(name) ?? '')
  const plain = (label: string) => label.replace('*', '')
  const message = [
    answer('topic'),
    `${plain(fields.firstName)}: ${answer('firstName')}`,
    `${plain(fields.lastName)}: ${answer('lastName')}`,
    `${plain(fields.email)}: ${answer('email')}`,
    `${plain(fields.company)}: ${answer('company')}`,
    `${plain(fields.phone)}: ${phonePrefix} ${answer('phone')}`,
    `${plain(fields.issue)}: ${answer('issue')}`,
  ].join('\n')
  window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
}

export function joinNewsletter(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const form = event.currentTarget
  subscribeToNewsletter(String(new FormData(form).get('email'))).then(
    () => {
      form.reset()
      toast.success('Welcome to the club!')
    },
    () => toast.error('Failed to subscribe. Please try again.'),
  )
}
