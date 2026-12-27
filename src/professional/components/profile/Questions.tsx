import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import type { Question } from '@/profile/content'

interface QuestionsProps {
  copy: { title: string; text?: string; items: Question[] }
  /** The open question, when the page needs to open one itself. */
  open?: string
  onOpenChange?: (question: string) => void
}

export default function Questions({ copy, open, onOpenChange }: QuestionsProps) {
  return (
    <section id="therapy-faq" className="pr-section pr-wrap pr-split pr-questions">
      <header>
        <h2>{copy.title}</h2>
        {copy.text && <p>{copy.text}</p>}
      </header>
      <Accordion type="single" collapsible value={open} onValueChange={onOpenChange}>
        {copy.items.map((item) => (
          <AccordionItem key={item.q} value={item.q}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
