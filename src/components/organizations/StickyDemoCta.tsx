import { useEffect, useState } from 'react'
import { Building2, MessageSquare } from 'lucide-react'

export { Building2 }
export function StickyDemoCta() {
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  return (
    <div
      className={`fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}
    >
      <div className="flex items-center gap-3 rounded-full border border-border bg-white/90 px-4 py-2.5 shadow-2xl backdrop-blur-md">
        <span className="hidden text-sm font-medium text-muted-foreground sm:block">
          Ready to get started?
        </span>
        <a
          href="#book-demo"
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/30 transition-all duration-200 hover:scale-105 hover:bg-primary/90"
        >
          📅 Book Free Demo
        </a>
        <a
          href="https://wa.me/918368738118?text=Hi%20Panha%2C%20I%20am%20interested%20in%20partnering%20with%20you%20for%20our%20organization."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:scale-105"
        >
          <MessageSquare className="h-4 w-4" />
          <span className="hidden sm:block">WhatsApp</span>
        </a>
      </div>
    </div>
  )
}
