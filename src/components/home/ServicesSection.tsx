import { Link } from 'react-router'
import { motion, type Variants } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'

export default function ServicesSection() {
  const cardVariants: Variants = {
    hidden: {
      opacity: 1,
      y: 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24,
      },
    },
  }
  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto items-center px-4 sm:px-6 lg:px-8 py-2">
      <div className="flex flex-col w-full justify-start items-start pb-4 mb-2">
        <h2 className="max-sm:text-2xl text-3xl font-bold text-left w-full sm:w-auto">Our Services</h2>
        <p className="sr-only">
          Panha is India's fastest peer-support network — one call away, you're not alone. Connect with a
          trained Buddy in under a minute or book confidential online counselling with qualified
          psychologists.
        </p>
      </div>
      <motion.div
        variants={{
          hidden: {
            opacity: 1,
          },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
        initial={false}
        whileInView="visible"
        viewport={{
          once: true,
          margin: '-50px',
        }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 w-full"
      >
        <motion.div
          variants={cardVariants}
          whileHover={{
            y: -8,
          }}
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 25,
          }}
          className="w-full h-full"
        >
          <Card className="flex flex-row md:flex-col h-full w-full items-stretch md:items-start overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="p-2.5 sm:p-4 sm:pb-3 w-[40%] md:w-full shrink-0 flex items-center justify-center">
              <img
                className="w-full h-full object-cover rounded-xl md:rounded-md md:h-auto aspect-square md:aspect-auto"
                src="/assets/oneonone.svg"
                width={300}
                height={200}
                loading="lazy"
                alt="One-on-one peer support session with a Panha Buddy"
              />
            </CardHeader>
            <div className="flex flex-col flex-1 justify-between w-[60%] md:w-full py-2.5 sm:py-0 pr-3 sm:pr-0 pl-1 sm:pl-0">
              <CardContent className="p-0 sm:p-4 sm:pt-0 sm:pb-3 flex flex-col justify-start sm:justify-center h-full sm:h-auto">
                <h3 className="mb-1 sm:mb-2 text-[15px] min-[375px]:text-base sm:text-xl font-extrabold sm:font-semibold leading-tight text-slate-800">
                  Talk to a Buddy
                </h3>
                <p className="text-slate-500 text-[10px] min-[375px]:text-[11px] sm:text-[13px] line-clamp-2 md:line-clamp-none leading-relaxed sm:mb-0 mb-1.5">
                  Open up about what's troubling you. A trained buddy will listen and support you.
                </p>
                <div className="hidden sm:block mt-1.5 text-[13px] italic text-primary font-medium leading-tight">
                  "It's okay to not be okay."
                </div>
              </CardContent>
              <CardFooter className="flex w-full flex-col sm:flex-row items-stretch sm:items-center justify-between p-0 sm:p-4 sm:pt-0 gap-1.5 min-[375px]:gap-2 mt-auto">
                <div className="sm:hidden text-[10px] min-[375px]:text-[11px] italic text-primary/90 font-bold leading-tight">
                  "It's okay to not be okay."
                </div>
                <div className="hidden sm:block text-[13px] text-slate-700 font-medium tracking-tight">
                  45 min • Peer Support
                </div>
                <Link to="/buddies" className="w-full sm:w-auto mt-0.5 sm:mt-0">
                  <Button
                    variant="default"
                    className="rounded-lg sm:rounded-md bg-primary hover:bg-primary/90 h-8 min-[375px]:h-9 sm:h-10 w-full sm:px-6 max-sm:text-[11px] min-[375px]:text-xs sm:text-sm text-white font-bold cursor-pointer"
                  >
                    Talk Now
                    <ChevronRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 ml-0.5 sm:ml-0" />
                  </Button>
                </Link>
              </CardFooter>
            </div>
          </Card>
        </motion.div>
        <motion.div
          variants={cardVariants}
          whileHover={{
            y: -8,
          }}
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 25,
          }}
          className="w-full h-full"
        >
          <Card className="flex flex-row md:flex-col h-full w-full items-stretch md:items-start overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="p-2.5 sm:p-4 sm:pb-3 w-[40%] md:w-full shrink-0 flex items-center justify-center">
              <img
                className="w-full h-full object-cover rounded-xl md:rounded-md md:h-auto aspect-square md:aspect-auto"
                src="/assets/councelling.png"
                width={300}
                height={200}
                loading="lazy"
                alt="Online counselling session with a qualified psychologist on Panha"
              />
            </CardHeader>
            <div className="flex flex-col flex-1 justify-between w-[60%] md:w-full py-2.5 sm:py-0 pr-3 sm:pr-0 pl-1 sm:pl-0">
              <CardContent className="p-0 sm:p-4 sm:pt-0 sm:pb-3 flex flex-col justify-start sm:justify-center h-full sm:h-auto">
                <h3 className="mb-1 sm:mb-2 text-[15px] min-[375px]:text-base sm:text-xl font-extrabold sm:font-semibold leading-tight text-slate-800">
                  Book a Counselling Session
                </h3>
                <p className="text-slate-500 text-[10px] min-[375px]:text-[11px] sm:text-[13px] line-clamp-2 md:line-clamp-none leading-relaxed sm:mb-0 mb-1.5">
                  Share what's on your mind. A qualified professional is here to listen and support you.
                </p>
                <div className="hidden sm:block mt-1.5 text-[13px] italic text-primary font-medium leading-tight">
                  "It's okay to ask for help."
                </div>
              </CardContent>
              <CardFooter className="flex w-full flex-col sm:flex-row items-stretch sm:items-center justify-between p-0 sm:p-4 sm:pt-0 gap-1.5 min-[375px]:gap-2 mt-auto">
                <div className="sm:hidden text-[10px] min-[375px]:text-[11px] italic text-primary/90 font-bold leading-tight">
                  "It's okay to ask for help."
                </div>
                <div className="hidden sm:block text-[13px] text-slate-700 font-medium tracking-tight">
                  45 min • Qualified Professionals
                </div>
                <Link to="/therapist" className="w-full sm:w-auto mt-0.5 sm:mt-0">
                  <Button
                    variant="default"
                    className="w-full sm:w-auto rounded-lg sm:rounded-md bg-primary hover:bg-primary/90 h-8 min-[375px]:h-9 sm:h-10 sm:px-6 max-sm:text-[11px] min-[375px]:text-xs sm:text-sm text-white font-bold cursor-pointer"
                  >
                    Booking
                    <ChevronRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 ml-0.5 sm:ml-0" />
                  </Button>
                </Link>
              </CardFooter>
            </div>
          </Card>
        </motion.div>
        <motion.div
          variants={cardVariants}
          whileHover={{
            y: -8,
          }}
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 25,
          }}
          className="w-full h-full"
        >
          <Card className="flex flex-row md:flex-col h-full w-full items-stretch md:items-start overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="p-2.5 sm:p-4 sm:pb-3 w-[40%] md:w-full shrink-0 flex items-center justify-center">
              <img
                className="w-full h-full object-cover rounded-xl md:rounded-md md:h-auto aspect-square md:aspect-auto"
                src="/assets/anonymous.svg"
                width={300}
                height={200}
                loading="lazy"
                alt="Anonymous emotional support chat on Panha"
              />
            </CardHeader>
            <div className="flex flex-col flex-1 justify-between w-[60%] md:w-full py-2.5 sm:py-0 pr-3 sm:pr-0 pl-1 sm:pl-0">
              <CardContent className="p-0 sm:p-4 sm:pt-0 sm:pb-3 flex flex-col justify-start sm:justify-center h-full sm:h-auto">
                <h3 className="mb-1 sm:mb-2 text-[15px] min-[375px]:text-base sm:text-xl font-extrabold sm:font-semibold leading-tight text-slate-800">
                  Anonymous chat
                </h3>
                <p className="text-slate-500 text-[10px] min-[375px]:text-[11px] sm:text-[13px] line-clamp-2 md:line-clamp-none leading-relaxed sm:mb-0 mb-1.5">
                  You don't have to share everything. Use our anonymous chat to open up safely.
                </p>
                <div className="hidden sm:block mt-1.5 text-[13px] italic text-primary font-medium leading-tight">
                  "Because your feelings matter."
                </div>
              </CardContent>
              <CardFooter className="flex w-full flex-col sm:flex-row items-stretch sm:items-center justify-between p-0 sm:p-4 sm:pt-0 gap-1.5 min-[375px]:gap-2 mt-auto">
                <div className="sm:hidden text-[10px] min-[375px]:text-[11px] italic text-primary/90 font-bold leading-tight">
                  "Because your feelings matter."
                </div>
                <div className="hidden sm:block text-[13px] text-slate-700 font-medium tracking-tight">
                  24 Hours • Support Community
                </div>
                <a
                  href="https://chat.whatsapp.com/IXHPmW1Ex0cDTpn9iMljwf?mode=wwt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto mt-0.5 sm:mt-0"
                >
                  <Button
                    variant="default"
                    className="w-full sm:w-auto rounded-lg sm:rounded-md bg-primary hover:bg-primary/90 h-8 min-[375px]:h-9 sm:h-10 sm:px-6 max-sm:text-[11px] min-[375px]:text-xs sm:text-sm text-white font-bold cursor-pointer"
                  >
                    Join
                    <ChevronRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 ml-0.5 sm:ml-0" />
                  </Button>
                </a>
              </CardFooter>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}
