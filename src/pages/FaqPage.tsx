import { Closing, Questions } from '@/professional/kit'
import { faqCategories } from '@/data/faqs'
import { Actions, Links, Opening, Page, Section } from '@/site/blocks'

const getId = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, '-')

export default function FaqPage() {
  return (
    <Page>
      <Opening art="chat" title="Frequently Asked Questions">
        <p className="b-lead">
          Everything you need to know about Panha, how it works, pricing, and how we protect your privacy.
        </p>
      </Opening>
      <Section>
        <Links
          items={faqCategories.map(({ category }) => ({ label: category, href: `#${getId(category)}` }))}
        />
      </Section>
      {faqCategories.map(({ category, questions }) => (
        <Questions key={category} id={getId(category)} copy={{ title: category, items: questions }} />
      ))}
      <Closing title="Still have questions?">
        <p>We are here to help you get the support you need.</p>
        <Actions isLight items={[{ label: 'Contact Support', href: 'mailto:support@panhacare.com' }]} />
      </Closing>
    </Page>
  )
}
