import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const journeyStops = [
  {
    id: 1,
    name: 'Ghosted',
    cx: 49,
    cy: 47,
    color: '#FF0000',
    badgeX: 84,
    badgeY: 24,
    badgeW: 140,
    badgeH: 46,
    textX: 154,
    textY: 55,
    fontSize: 22,
    progress: 0.05,
  },
  {
    id: 2,
    name: 'FOMO',
    cx: 126,
    cy: 175,
    color: '#EAB308',
    badgeX: 168,
    badgeY: 151,
    badgeW: 118,
    badgeH: 46,
    textX: 227,
    textY: 182,
    fontSize: 22,
    progress: 0.13,
  },
  {
    id: 3,
    name: 'Pressure',
    cx: 145,
    cy: 311,
    color: '#6A0572',
    badgeX: 30,
    badgeY: 376,
    badgeW: 140,
    badgeH: 46,
    textX: 100,
    textY: 407,
    fontSize: 22,
    progress: 0.22,
  },
  {
    id: 4,
    name: 'Left Out',
    cx: 317,
    cy: 295,
    color: '#1E90FF',
    badgeX: 360,
    badgeY: 271,
    badgeW: 140,
    badgeH: 46,
    textX: 430,
    textY: 302,
    fontSize: 22,
    progress: 0.4,
  },
  {
    id: 5,
    name: 'Self Doubt',
    cx: 329,
    cy: 483,
    color: '#16A34A',
    badgeX: 145,
    badgeY: 486,
    badgeW: 155,
    badgeH: 46,
    textX: 222,
    textY: 517,
    fontSize: 22,
    progress: 0.55,
  },
  {
    id: 6,
    name: 'Overthinking',
    cx: 496,
    cy: 460,
    color: '#7681E7',
    badgeX: 535,
    badgeY: 390,
    badgeW: 185,
    badgeH: 46,
    textX: 627,
    textY: 421,
    fontSize: 22,
    progress: 0.83,
  },
  {
    id: 7,
    name: 'Panha',
    subLabel: 'Your safe spot',
    cx: 635,
    cy: 643,
    color: '#FF4A0E',
    badgeX: 0,
    badgeY: 0,
    badgeW: 0,
    badgeH: 0,
    textX: 635,
    textY: 696,
    fontSize: 30,
    progress: 0.98,
  },
]
export default function MobileJourneyMap() {
  const [isMounted, setIsMounted] = useState(false)
  const [activeStop, setActiveStop] = useState(-1)
  const [isFinished, setIsFinished] = useState(false)
  const [runKey, setRunKey] = useState(0)
  const motionRef = useRef<SVGAnimateMotionElement>(null)
  const restart = () => {
    setIsFinished(false)
    setActiveStop(-1)
    setRunKey((prev) => prev + 1)
  }
  useEffect(() => {
    setIsMounted(true)
  }, [])
  useEffect(() => {
    if (!isMounted) return
    let startTime: number | null = null
    let frameId = 0
    const startMotion = () => {
      try {
        motionRef.current?.beginElement()
      } catch {
        // The browser may not support restarting SMIL animations; the static map still renders.
      }
    }
    startMotion()
    const motionTimeout = setTimeout(startMotion, 20)
    frameId = requestAnimationFrame(function tick(timestamp) {
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      if (elapsed < 9500) {
        setIsFinished(false)
        const progress = elapsed / 9500
        let current = -1
        for (let i = 0; i < journeyStops.length; i++) if (progress >= journeyStops[i].progress) current = i
        setActiveStop(current)
        frameId = requestAnimationFrame(tick)
      } else {
        setIsFinished(true)
        setActiveStop(journeyStops.length - 1)
      }
    })
    return () => {
      clearTimeout(motionTimeout)
      cancelAnimationFrame(frameId)
    }
  }, [runKey, isMounted])
  return (
    <div
      className="w-full relative select-none flex items-center justify-center cursor-pointer"
      onClick={() => {
        if (isFinished) restart()
      }}
    >
      <svg
        viewBox="-25 -20 805 805"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-xl overflow-visible"
      >
        <defs>
          <filter id="label-shadow-mobile" x="-30%" y="-40%" width="160%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodOpacity="0.25" />
          </filter>
          <filter id="car-shadow-blur-mobile" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.8" />
          </filter>
          <filter id="light-glow-mobile" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="map-pin-glow-mobile" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="headlightConeMobile" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fffbbf" stopOpacity="0.9" />
            <stop offset="30%" stopColor="#fef08a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="carPaintMobile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="25%" stopColor="#2563eb" />
            <stop offset="70%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="roofPaintMobile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="40%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1e40af" />
          </linearGradient>
          <linearGradient id="glassGradMobile" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e3f0ff" />
            <stop offset="40%" stopColor="#7fb5ec" />
            <stop offset="85%" stopColor="#1d4c7d" />
            <stop offset="100%" stopColor="#091b2e" />
          </linearGradient>
        </defs>
        <image
          href="/assets/mobile-hero.png"
          x="0"
          y="0"
          width="755"
          height="761"
          preserveAspectRatio="xMidYMid meet"
        />
        <g id="mobile-genz-labels">
          {journeyStops.map((item) => {
            if (item.id === 7) return null
            const isActive = isMounted && activeStop === item.id - 1
            return (
              <motion.g
                key={item.id}
                filter="url(#label-shadow-mobile)"
                initial={{
                  opacity: 0.95,
                  scale: 1,
                }}
                animate={{
                  scale: isActive ? 1.14 : 1,
                  y: isActive ? -4 : 0,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 16,
                }}
              >
                <rect
                  x={item.badgeX}
                  y={item.badgeY}
                  width={item.badgeW}
                  height={item.badgeH}
                  rx={item.badgeH / 2}
                  ry={item.badgeH / 2}
                  fill={item.color}
                  opacity="0.96"
                />
                <text
                  x={item.textX}
                  y={item.textY}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize={item.fontSize}
                  fontWeight="800"
                  letterSpacing="-0.2px"
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                  }}
                >
                  {item.name}
                </text>
              </motion.g>
            )
          })}
        </g>
        {isMounted &&
          journeyStops.map((item, index) =>
            item.id === 7 ? (
              <g key={item.id}>
                <motion.path
                  d="M 635 703 L 668 656 A 40 40 0 1 0 602 656 Z"
                  fill={item.color}
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    scale: [1, 1.25, 1],
                    opacity: [0.15, 0.45, 0.15],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: 'easeInOut',
                  }}
                  filter="url(#map-pin-glow-mobile)"
                />
                <motion.path
                  d="M 635 703 L 668 656 A 40 40 0 1 0 602 656 Z"
                  fill={item.color}
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    scale: [1, 1.12, 1],
                    opacity: [0.22, 0.6, 0.22],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.6,
                    ease: 'easeInOut',
                    delay: 0.2,
                  }}
                  filter="url(#map-pin-glow-mobile)"
                />
              </g>
            ) : (
              <g key={item.id}>
                {activeStop >= index && (
                  <>
                    <motion.circle
                      cx={item.cx}
                      cy={item.cy}
                      r="32"
                      fill={item.color}
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: [0.15, 0.55, 0.15],
                        scale: [1, 1.45, 1],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        delay: 0.2 * index,
                        ease: 'easeInOut',
                      }}
                    />
                    <motion.circle
                      cx={item.cx}
                      cy={item.cy}
                      r="20"
                      fill={item.color}
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: [0.3, 0.8, 0.3],
                        scale: [1, 1.25, 1],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.2,
                        delay: 0.2 * index,
                        ease: 'easeInOut',
                      }}
                    />
                  </>
                )}
              </g>
            ),
          )}
        {isMounted && (
          <motion.g
            key={`mobile-car-run-${runKey}`}
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.25,
            }}
            onClick={(event) => {
              event.stopPropagation()
              restart()
            }}
            className="cursor-pointer"
            style={{
              pointerEvents: 'auto',
            }}
          >
            <animateMotion
              ref={motionRef}
              begin="indefinite"
              dur="9.5s"
              repeatCount="1"
              fill="freeze"
              path="M 23.0 96.0 C 26.2 96.3, 35.0 97.3, 42.0 98.0 C 49.0 98.7, 55.2 97.7, 65.0 100.0 C 74.8 102.3, 91.0 105.3, 101.0 112.0 C 111.0 118.7, 120.5 128.0, 125.0 140.0 C 129.5 152.0, 128.2 168.5, 128.0 184.0 C 127.8 199.5, 125.3 219.8, 124.0 233.0 C 122.7 246.2, 121.0 254.5, 120.0 263.0 C 119.0 271.5, 118.3 277.0, 118.0 284.0 C 117.7 291.0, 116.3 296.0, 118.0 305.0 C 119.7 314.0, 124.0 329.3, 128.0 338.0 C 132.0 346.7, 136.5 352.3, 142.0 357.0 C 147.5 361.7, 153.8 364.7, 161.0 366.0 C 168.2 367.3, 175.2 366.2, 185.0 365.0 C 194.8 363.8, 208.7 361.5, 220.0 359.0 C 231.3 356.5, 243.8 352.2, 253.0 350.0 C 262.2 347.8, 266.2 347.0, 275.0 346.0 C 283.8 345.0, 294.8 342.8, 306.0 344.0 C 317.2 345.2, 331.5 348.2, 342.0 353.0 C 352.5 357.8, 362.0 364.5, 369.0 373.0 C 376.0 381.5, 381.2 394.5, 384.0 404.0 C 386.8 413.5, 387.5 420.5, 386.0 430.0 C 384.5 439.5, 379.2 452.8, 375.0 461.0 C 370.8 469.2, 365.7 474.7, 361.0 479.0 C 356.3 483.3, 351.3 481.7, 347.0 487.0 C 342.7 492.3, 339.2 502.5, 335.0 511.0 C 330.8 519.5, 328.3 532.0, 322.0 538.0 C 315.7 544.0, 301.3 543.3, 297.0 547.0 C 292.7 550.7, 293.8 554.5, 296.0 560.0 C 298.2 565.5, 304.7 574.2, 310.0 580.0 C 315.3 585.8, 322.2 592.8, 328.0 595.0 C 333.8 597.2, 336.7 593.5, 345.0 593.0 C 353.3 592.5, 369.7 594.2, 378.0 592.0 C 386.3 589.8, 390.0 584.0, 395.0 580.0 C 400.0 576.0, 402.8 573.3, 408.0 568.0 C 413.2 562.7, 420.7 554.3, 426.0 548.0 C 431.3 541.7, 436.0 534.8, 440.0 530.0 C 444.0 525.2, 445.7 522.7, 450.0 519.0 C 454.3 515.3, 459.7 511.0, 466.0 508.0 C 472.3 505.0, 481.3 502.3, 488.0 501.0 C 494.7 499.7, 499.7 498.7, 506.0 500.0 C 512.3 501.3, 520.3 504.7, 526.0 509.0 C 531.7 513.3, 537.0 521.2, 540.0 526.0 C 543.0 530.8, 542.3 531.7, 544.0 538.0 C 545.7 544.3, 548.3 557.3, 550.0 564.0 C 551.7 570.7, 552.0 571.8, 554.0 578.0 C 556.0 584.2, 558.7 593.5, 562.0 601.0 C 565.3 608.5, 570.0 616.8, 574.0 623.0 C 578.0 629.2, 579.2 634.8, 586.0 638.0 C 592.8 641.2, 606.8 641.3, 615.0 642.0 C 623.2 642.7, 631.7 642.0, 635.0 642.0"
              rotate="auto"
              calcMode="linear"
              keyPoints="0;1"
              keyTimes="0;1"
            />
            <g transform="scale(1.35)">
              <ellipse
                cx="-1.5"
                cy="2"
                rx="24"
                ry="12"
                fill="#000000"
                opacity="0.35"
                filter="url(#car-shadow-blur-mobile)"
              />
              <rect x="9" y="-12.5" width="7" height="2.5" rx="1" fill="#111111" />
              <rect x="9" y="10" width="7" height="2.5" rx="1" fill="#111111" />
              <rect x="-16" y="-12.5" width="7" height="2.5" rx="1" fill="#111111" />
              <rect x="-16" y="10" width="7" height="2.5" rx="1" fill="#111111" />
              <path
                d="M-23,-6 C-23,-10 -18,-11 -12,-11 C-8,-11 -5,-10 0,-10 C5,-10 8,-11 12,-11 C18,-11 23,-10 23,-6 L23,6 C23,10 18,11 12,11 C8,11 5,10 0,10 C-5,10 -8,11 -12,11 C-18,11 -23,10 -23,6 Z"
                fill="url(#carPaintMobile)"
              />
              <path
                d="M-13,-7 C-13,-8 -7,-9 4,-9 C7,-9 10,-7 11,-5 C11.5,-3 11.5,3 11,5 C10,7 7,9 4,9 C-7,9 -13,8 -13,7 Z"
                fill="url(#glassGradMobile)"
              />
              <path
                d="M-8,-6.5 C-8,-7 -4,-7.5 2,-7.5 C3.5,-7.5 4.5,-6.5 5,-5 C5.5,-3.5 5.5,3.5 5,5 C4.5,6.5 3.5,7.5 2,7.5 C-4,7.5 -8,7 -8,6.5 Z"
                fill="url(#roofPaintMobile)"
              />
              <path
                d="M-8,-7 L6,-3 M-12,3 L2,7"
                stroke="#ffffff"
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.3"
              />
              <path
                d="M11,-4 C13,-4 18,-3 21,-2 M11,4 C13,4 18,3 21,2"
                stroke="#1e3a8a"
                strokeWidth="0.8"
                opacity="0.5"
                fill="none"
              />
              <path
                d="M7,-9 C7,-11 5,-12 4,-12 C3.5,-12 3.5,-11 4.5,-9.5 C5.5,-8.5 7,-9 7,-9 Z"
                fill="#2563eb"
                stroke="#1e3a8a"
                strokeWidth="0.5"
              />
              <path
                d="M7,9 C7,11 5,12 4,12 C3.5,12 3.5,11 4.5,9.5 C5.5,8.5 7,9 7,9 Z"
                fill="#2563eb"
                stroke="#1e3a8a"
                strokeWidth="0.5"
              />
              <circle cx="22" cy="-5" r="2.2" fill="#e2e8f0" />
              <circle cx="22" cy="5" r="2.2" fill="#e2e8f0" />
              <circle cx="-22" cy="-4.5" r="2" fill="#991b1b" />
              <circle cx="-22" cy="4.5" r="2" fill="#991b1b" />
              <path
                d="M-21,-8 C-22,-4 -22,4 -21,8"
                stroke="#3b82f6"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.7"
                fill="none"
              />
            </g>
          </motion.g>
        )}
        {isMounted && isFinished && (
          <g
            onClick={(event) => {
              event.stopPropagation()
              restart()
            }}
            className="cursor-pointer"
            style={{
              pointerEvents: 'auto',
            }}
          >
            <circle cx="635" cy="642" r="75" fill="transparent" />
          </g>
        )}
      </svg>
    </div>
  )
}
