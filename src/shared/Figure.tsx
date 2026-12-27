import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

/** Counts up to a figure such as `18K+` or `4.5`. Text without a leading number is shown as is. */
export default function Figure({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null)
  const isSeen = useInView(ref, { once: true, amount: 0.8 })
  const isCalm = useReducedMotion()
  const [display, setDisplay] = useState(value)
  const [, digits = '', suffix = ''] = value.match(/^([\d.]+)(.*)$/) ?? []

  useEffect(() => {
    if (!isSeen || isCalm || !digits) return
    const decimals = digits.split('.')[1]?.length ?? 0
    const controls = animate(0, Number(digits), {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(latest.toFixed(decimals) + suffix),
    })
    return () => controls.stop()
  }, [isSeen, isCalm, digits, suffix])

  return <dd ref={ref}>{display}</dd>
}
