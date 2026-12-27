import { motion } from 'framer-motion'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { faqCategories } from '@/data/faqs'

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-background pt-12 md:pt-16 pb-12">
      <section className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:pb-12 bg-white">
        <div className="text-center mb-6 max-sm:-mt-4">
          <h1 className="text-[22px] min-[375px]:text-2xl sm:text-3xl md:text-5xl font-bold mb-2 md:mb-4 text-zinc-900 tracking-tight max-sm:whitespace-nowrap">
            Frequently Asked Questions
          </h1>
          <p className="text-xs min-[375px]:text-[13px] sm:text-base md:text-lg text-zinc-600 max-w-2xl mx-auto max-sm:px-1 max-sm:leading-relaxed">
            {'Everything you need to know about Panha, '}
            <br className="block sm:hidden" />
            {' how it works, pricing, and how we protect your privacy.'}
          </p>
        </div>
        <div className="flex flex-col gap-6">
          {faqCategories.map((item, index) => (
            <motion.div
              key={item.category}
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.3,
                delay: 0.1 * index,
              }}
              className="flex flex-col gap-4"
            >
              <h2 className="text-xl md:text-2xl font-bold text-zinc-900 px-1">{item.category}</h2>
              <div className="bg-slate-50 border border-slate-200 overflow-hidden">
                <Accordion type="single" collapsible className="w-full">
                  {item.questions.map((item2, index2) => (
                    <AccordionItem
                      key={index2}
                      value={`item-${index}-${index2}`}
                      className="px-2 sm:px-4 hover:bg-slate-100 transition-colors border-slate-200"
                    >
                      <AccordionTrigger className="text-left font-semibold text-sm sm:text-base hover:no-underline py-4 text-zinc-800">
                        {item2.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-zinc-600 sm:text-base leading-relaxed pb-4">
                        {item2.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 p-8 bg-blue-50 border border-blue-100 rounded-3xl text-center max-w-2xl mx-auto">
          <h3 className="text-xl font-bold mb-3 text-zinc-900">Still have questions?</h3>
          <p className="text-base text-zinc-600 mb-6">We are here to help you get the support you need.</p>
          <a
            href="mailto:support@panhacare.com"
            className="inline-block bg-[#52a0e2] hover:bg-[#4290d2] text-white font-medium px-8 py-3 rounded-full transition-all shadow-md"
          >
            Contact Support
          </a>
        </div>
      </section>
    </div>
  )
}
