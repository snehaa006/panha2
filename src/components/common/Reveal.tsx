import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  className?: string
  id?: string
}

/** Eases a page section into place the first time it nears the viewport. */
export default function Reveal({ children, className, id }: RevealProps) {
  return (
    <motion.div
      id={id}
      initial={false}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: '200px 0px -50px 0px',
      }}
      transition={{
        duration: 0.28,
        ease: 'easeOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
