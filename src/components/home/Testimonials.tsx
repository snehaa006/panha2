import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { motion, useAnimationControls } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface Testimonial {
  star: number
  text: string
  name: string
  date: string
}

function StarRating({ star }: { star: number }) {
  return (
    <div className="mb-2 flex gap-1" role="img" aria-label={`Rated ${star} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          className={`${index < star ? (star < 2 ? 'bg-red-400' : star < 4 ? 'bg-amber-400' : 'bg-[#00B67A]') : 'bg-gray-300'} p-1`}
          aria-hidden="true"
        >
          <img src="/assets/star.svg" width={20} height={20} alt="" aria-hidden="true" loading="lazy" />
        </span>
      ))}
    </div>
  )
}

function TestimonialCard({ star, text, name, date }: Testimonial) {
  return (
    <div className="xl:w-[280px]">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div className="font-semibold text-gray-800">{name}</div>
            <div className="text-sm text-gray-500">{date}</div>
          </div>
        </CardHeader>
        <hr />
        <CardContent>
          <StarRating star={star} />
          {text}
        </CardContent>
      </Card>
    </div>
  )
}

const testimonials: Testimonial[] = [
  {
    star: 5,
    text: 'I didn’t expect much from a free session, but it really helped me calm down.',
    name: 'Rajesh Kumar',
    date: 'Jan 15, 2026',
  },
  {
    star: 4,
    text: 'This makes me believe in humanity and good peoples! Kudos to the entire team Panha!',
    name: 'Priya Sharma',
    date: 'Feb 20, 2026',
  },
  {
    star: 4,
    text: "It's a genuinely healthy and supportive space and that itself makes a big difference!",
    name: 'Amit Patel',
    date: 'Feb 22, 2026',
  },
  {
    star: 4,
    text: 'Team Panha has provided me a constant safe space to be myself and talk about things that bothers me, without any judgement! I wish I could thank each one of them!',
    name: 'Neha Gupta',
    date: 'Mar 5, 2026',
  },
  {
    star: 5,
    text: 'They guided me through the situation truly helped clear my cluttered mind.',
    name: 'Vikram Singh',
    date: 'Mar 18, 2026',
  },
  {
    star: 5,
    text: 'I was scared to talk at first in community, thinking if people would judge me, but I fortunately, I was proven completely wrong! They were so supportive!',
    name: 'Ananya Reddy',
    date: 'Apr 1, 2026',
  },
  {
    star: 5,
    text: 'This community feels like a warm hug on rainy days! I had not been feeling like myself lately, but after having a talk within community, it felt like I AM NOT ALONE! Thank you for it!',
    name: 'Rahul Verma',
    date: 'Apr 5, 2026',
  },
  {
    star: 5,
    text: 'A huge thank you, Team Panha! Looking forward to a healthy and safe future! You have been a great support and also, thank you to people who stayed up all the time, and helped me navigate the situation!',
    name: 'Kavya Iyer',
    date: 'Apr 28, 2026',
  },
  {
    star: 5,
    text: "I really want to appreciate PANHA' s initiative. Often, the things that appear normal are the hardest to talk about. Having a platform like this was truly needed to create a safe and healthy mental space",
    name: 'Arjun Mehta',
    date: 'May 10, 2026',
  },
  {
    star: 5,
    text: 'They really helped me to clear out my mind, and the community is so supportive!',
    name: 'Sneha Desai',
    date: 'May 12, 2026',
  },
  {
    star: 5,
    text: 'Buddies are always up for being there for someone, and making them feel that, they are not alone in this!',
    name: 'Rohan Joshi',
    date: 'May 15, 2026',
  },
  {
    star: 5,
    text: 'Incredibly grateful for the buddies who helped me find calm and support',
    name: 'Divya Nair',
    date: 'Jun 1, 2026',
  },
  {
    star: 5,
    text: 'Thank you, for being there! I am looking on the brighter side of life now!',
    name: 'Karan Malhotra',
    date: 'Jun 10, 2026',
  },
  {
    star: 3,
    text: 'This community is genuinely helpful , simply talking things out here gave me the clarity I needed to resolve my issue',
    name: 'Isha Kapoor',
    date: 'Jun 23, 2026',
  },
]
/** Desktop wall: five columns scrolling in alternating directions. */
const columns = [
  {
    items: testimonials.slice(0, 3),
    y: ['0%', '-50%'],
    duration: 25,
    className: 'flex origin-right translate-x-[2rem] scale-[0.8] flex-col gap-4',
  },
  {
    items: testimonials.slice(3, 6),
    y: ['-50%', '0%'],
    duration: 30,
    className: 'flex origin-right scale-[0.9] flex-col gap-4',
  },
  { items: testimonials.slice(6, 8), y: ['0%', '-50%'], duration: 20, className: 'z-12 flex flex-col gap-4' },
  {
    items: testimonials.slice(8, 11),
    y: ['-50%', '0%'],
    duration: 35,
    className: 'z-10 flex origin-left scale-[0.9] flex-col gap-4',
  },
  {
    items: testimonials.slice(11, 14),
    y: ['0%', '-50%'],
    duration: 28,
    className: 'flex origin-left translate-x-[-2rem] scale-[0.8] flex-col gap-4',
  },
]

export default function Testimonials() {
  const navigate = useNavigate()
  const trackRef = useRef<HTMLDivElement>(null)
  const [halfWidth, setHalfWidth] = useState(0)
  const controls = useAnimationControls()

  useEffect(() => {
    if (trackRef.current) setHalfWidth(trackRef.current.scrollWidth / 2)
  }, [])

  const startMarquee = useCallback(() => {
    void controls.start({
      x: -halfWidth,
      transition: { duration: 20, ease: 'linear', repeat: Infinity, repeatType: 'loop' },
    })
  }, [controls, halfWidth])

  useEffect(() => {
    if (halfWidth > 0) startMarquee()
  }, [halfWidth, startMarquee])

  return (
    <div className="flex flex-col items-center justify-center bg-linear-to-t from-white via-blue-200 to-white py-8">
      <h2 className="my-4 px-2 text-center text-3xl font-bold text-zinc-800 max-sm:text-[20px] max-sm:leading-[1.2] min-[375px]:max-sm:text-[22px]">
        {'You are just one session away '}
        <br className="sm:hidden" />
        from changing your life
      </h2>
      <div className="mt-2 mb-8 flex gap-2 px-2 w-full justify-center flex-row">
        <Button
          className="max-sm:px-2 max-sm:text-[11px] max-sm:h-8 flex-1 sm:flex-none whitespace-nowrap cursor-pointer"
          onClick={() => navigate('/buddies')}
        >
          Talk to a buddy now
        </Button>
        <Button
          variant="outline"
          className="max-sm:px-2 max-sm:text-[11px] max-sm:h-8 flex-1 sm:flex-none whitespace-nowrap cursor-pointer"
          onClick={() =>
            window.open(
              'https://chat.whatsapp.com/IXHPmW1Ex0cDTpn9iMljwf?mode=wwt',
              '_blank',
              'noopener,noreferrer',
            )
          }
        >
          Join a support group
        </Button>
      </div>
      <div
        className="hidden w-fit min-[1110px]:block h-[600px] overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)',
        }}
      >
        <div className="grid grid-cols-5 gap-4 h-full">
          {columns.map((column, index) => (
            <div key={index} className={column.className}>
              <motion.div
                className="flex flex-col"
                animate={{ y: column.y }}
                transition={{
                  duration: column.duration,
                  ease: 'linear',
                  repeat: Infinity,
                }}
              >
                <div className="flex flex-col gap-4 pb-4">
                  {column.items.map((item) => (
                    <TestimonialCard key={item.name} {...item} />
                  ))}
                </div>
                <div className="flex flex-col gap-4 pb-4" aria-hidden="true">
                  {column.items.map((item) => (
                    <TestimonialCard key={item.name} {...item} />
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
      <div className="hidden w-full cursor-grab overflow-hidden active:cursor-grabbing max-[1109px]:block">
        <motion.div
          ref={trackRef}
          className="flex"
          drag="x"
          dragConstraints={{
            right: 0,
            left: -halfWidth,
          }}
          animate={controls}
          onHoverStart={controls.stop}
          onHoverEnd={startMarquee}
          onDragStart={controls.stop}
          onDragEnd={startMarquee}
        >
          {testimonials.map((item, index) => (
            <div key={index} className="w-80 flex-shrink-0 px-2">
              <TestimonialCard {...item} />
            </div>
          ))}
          {testimonials.map((item, index) => (
            <div key={`dup-${index}`} className="w-80 flex-shrink-0 px-2" aria-hidden="true">
              <TestimonialCard {...item} />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
