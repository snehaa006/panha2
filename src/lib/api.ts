/** Base URL of the backend. Empty means same origin, i.e. `/api/...` next to the site. */
const API_URL = import.meta.env.VITE_API_URL ?? ''

async function postJson(path: string, body: unknown): Promise<void> {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`Request to ${path} failed with status ${response.status}`)
}

export const subscribeToNewsletter = (email: string) => postJson('/api/subscribe', { email })

export interface DemoRequest {
  firstName: string
  lastName: string
  email: string
  phone: string
  company: string
  issue: string
}

export const requestDemo = (request: DemoRequest) =>
  postJson('/api/contact', { ...request, inquiryType: 'b2b_demo' })
