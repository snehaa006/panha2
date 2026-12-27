import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { motion } from 'framer-motion'
import { GripVertical } from 'lucide-react'
import { whatsappLink } from '@/lib/constants'

export default function WhatsAppWidget() {
  const pathname = useLocation().pathname
  const isDragging = useRef(false)
  const dragDistance = useRef(0)
  const [constraints, setConstraints] = useState({
    left: -320,
    right: 10,
    top: -600,
    bottom: 10,
  })
  useEffect(() => {
    const updateConstraints = () => {
      setConstraints({
        left: -(window.innerWidth - 140),
        right: 20,
        top: -(window.innerHeight - 100),
        bottom: 20,
      })
    }
    updateConstraints()
    window.addEventListener('resize', updateConstraints)
    return () => window.removeEventListener('resize', updateConstraints)
  }, [])
  const isOrganizationPage = pathname.startsWith('/for-organizations/')
  if (isOrganizationPage) return null
  return (
    <motion.aside
      drag
      dragConstraints={constraints}
      dragMomentum={false}
      dragElastic={0.08}
      whileDrag={{
        scale: 1.04,
        cursor: 'grabbing',
      }}
      onDragStart={() => {
        isDragging.current = true
      }}
      onDrag={(_event, info) => {
        dragDistance.current = Math.abs(info.offset.x) + Math.abs(info.offset.y)
      }}
      onDragEnd={() => {
        setTimeout(() => {
          isDragging.current = false
          dragDistance.current = 0
        }, 150)
      }}
      aria-label="WhatsApp Support"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 touch-none cursor-grab active:cursor-grabbing select-none"
    >
      <div className="flex items-center gap-1.5 bg-[#242528] hover:bg-[#1a1b1d] text-white pl-2 sm:pl-3 pr-2 py-2 rounded-full shadow-2xl border border-white/10 hover:shadow-emerald-500/20 active:scale-95 transition-all duration-300 group">
        <div
          className="flex items-center justify-center p-1 text-zinc-500 group-hover:text-zinc-300 transition-colors cursor-grab active:cursor-grabbing touch-none shrink-0"
          title="Drag to reposition anywhere"
        >
          <GripVertical className="w-3.5 h-3.5 opacity-60" />
        </div>
        <a
          href={whatsappLink('Hi Panha, I want to talk to someone.')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => {
            if (isDragging.current || dragDistance.current > 5) {
              event.preventDefault()
              event.stopPropagation()
            }
          }}
          className="flex items-center gap-2.5 sm:gap-3 outline-none"
          aria-label="Message here on WhatsApp"
        >
          <div className="flex flex-col text-left leading-tight">
            <span className="text-[13px] sm:text-[14px] font-bold text-white tracking-tight">
              Message here
            </span>
            <span className="text-[10.5px] sm:text-[11.5px] font-medium text-zinc-400 mt-0.5">
              Reply in Minutes
            </span>
          </div>
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#25D366] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-300 border-2 border-[#242528] rounded-full animate-ping opacity-75" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#242528] rounded-full" />
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
          </div>
        </a>
      </div>
    </motion.aside>
  )
}
