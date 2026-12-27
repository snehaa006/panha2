import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

function Word({
  children,
  range,
  progress,
}: {
  children: string
  range: number[]
  progress: MotionValue<number>
}) {
  const isCalm = useReducedMotion()
  const opacity = useTransform(progress, range, [0.22, 1])
  return <motion.span style={isCalm ? undefined : { opacity }}>{children} </motion.span>
}

/** A paragraph that is read out word by word as it moves up the screen. */
export default function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'end 0.6'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className="pr-statement">
      {words.map((word, index) => (
        <Word
          key={index}
          progress={scrollYProgress}
          range={[index / words.length, Math.min(1, (index + 4) / words.length)]}
        >
          {word}
        </Word>
      ))}
    </p>
  )
}
