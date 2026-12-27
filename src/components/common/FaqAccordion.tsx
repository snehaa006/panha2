import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Faq } from '@/lib/types'

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openItems, setOpenItems] = useState(() => new Set([0, 1]))
  return (
    <div className="space-y-3">
      {faqs.map((item, index) => {
        const isOpen = openItems.has(index)
        return (
          <div
            key={index}
            className={`rounded-2xl border transition-all duration-200 ${isOpen ? 'border-[#0073B1]/30 bg-gradient-to-br from-[#F0F9FF]/70 to-white shadow-sm' : 'border-slate-200/80 bg-white hover:border-slate-300'}`}
          >
            <button
              type="button"
              onClick={() => {
                setOpenItems((prev) => {
                  const next = new Set(prev)
                  if (next.has(index)) {
                    next.delete(index)
                  } else {
                    next.add(index)
                  }
                  return next
                })
              }}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${isOpen ? 'bg-[#0073B1] text-white' : 'bg-slate-100 text-slate-600'}`}
                >
                  Q
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  {item.question}
                </h3>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#0073B1]' : ''}`}
              />
            </button>
            <div
              className={`grid transition-all duration-200 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-4 pl-14 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
