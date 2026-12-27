import { Link } from 'react-router'
import BuddyCard from '@/components/buddies/BuddyCard'
import AppDownloadBanner from '@/components/home/AppDownloadBanner'
import BenefitsCarousel from '@/components/home/BenefitsCarousel'
import ContactSection from '@/components/contact/ContactSection'
import DesktopJourneyMap from '@/components/home/DesktopJourneyMap'
import MediaCoverage from '@/components/home/MediaCoverage'
import MobileJourneyMap from '@/components/home/MobileJourneyMap'
import RecognitionMarquee from '@/components/home/RecognitionMarquee'
import Reveal from '@/components/common/Reveal'
import ServicesSection from '@/components/home/ServicesSection'
import StatsRow from '@/components/home/StatsRow'
import TalkNowButton from '@/components/home/TalkNowButton'
import Testimonials from '@/components/home/Testimonials'
import VideoStories from '@/components/home/VideoStories'
import { buddies } from '@/data/profiles'

const featuredSlugs = [
  'priyanshi',
  'vridhi-v',
  'rhythm',
  'kifah',
  'riddhi',
  'jahnavi',
  'siya',
  'jagriti-kumari-jha',
]
const featuredBuddies = featuredSlugs.flatMap((slug) => buddies.find((buddy) => buddy.slug === slug) ?? [])

export default function HomePage() {
  return (
    <>
      <section className="relative flex flex-col pt-1 sm:pt-2 md:pt-2 items-center justify-center w-full max-w-[1451px] mx-auto pb-0 sm:pb-4 md:pb-6 lg:pb-0">
        <div className="sm:hidden flex flex-col w-full px-4 pt-1 font-bold italic tracking-tight z-10">
          <div className="w-full flex justify-start pl-0.5">
            <span className="drop-shadow-sm text-[7.5vw] min-[390px]:text-[30px] leading-tight text-slate-900 whitespace-nowrap tracking-tighter">
              Talk to Someone who
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 mt-1.5 w-full flex-nowrap">
            <span className="drop-shadow-sm text-[7vw] min-[390px]:text-[27px] leading-tight text-slate-900 whitespace-nowrap">
              {'Understands '}
              <span className="text-primary">You</span>
            </span>
            <div className="shrink-0 flex items-center scale-90 min-[375px]:scale-95 origin-right">
              <TalkNowButton />
            </div>
          </div>
        </div>
        <div className="hidden sm:flex absolute sm:top-1 md:top-2 lg:top-3 xl:top-4 sm:right-6 md:right-8 lg:right-12 xl:right-[5rem] sm:w-auto sm:px-0 sm:items-end flex-col z-10">
          <h1 className="text-right sm:text-xl md:text-2xl lg:text-4xl xl:text-5xl font-bold italic sm:leading-tight lg:leading-normal tracking-tight">
            <span className="drop-shadow-sm">
              {'Talk to Someone who Understands '}
              <span className="text-primary">You</span>
            </span>
          </h1>
          <div className="mt-2 md:mt-3 lg:mt-4 scale-90 md:scale-95 lg:scale-100 origin-right">
            <TalkNowButton />
          </div>
        </div>
        <div className="block sm:hidden w-full max-w-[430px] mx-auto px-1.5 min-[375px]:px-2.5 mt-2 pb-0 z-0">
          <MobileJourneyMap />
        </div>
        <div className="hidden sm:block sm:mt-2 md:mt-1.5 lg:mt-1 xl:mt-0.5 w-[96%] sm:w-[94%] md:w-[92%] lg:w-[85%] max-w-[1380px] mx-auto">
          <DesktopJourneyMap />
        </div>
      </section>
      <div className="mt-2.5 sm:mt-2 md:mt-0 relative z-10 w-full">
        <StatsRow />
      </div>
      <div className="w-full">
        <VideoStories />
      </div>
      <Reveal className="buddies">
        <div id="buddies">
          <section className="w-full bg-white">
            <div className="flex flex-col w-full max-w-7xl mx-auto items-center px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pb-10 sm:pb-14">
              <div className="flex w-full justify-start sm:justify-between items-center pb-3 sm:pb-4 mb-2 sm:mb-3">
                <h2 className="max-sm:text-2xl text-3xl font-bold text-left w-full sm:w-auto">
                  Meet Our Buddies
                </h2>
                <Link
                  to="/buddies"
                  className="hidden sm:inline-flex px-4 py-2 sm:px-8 sm:py-3 bg-[#0073B1] hover:bg-[#005C8E] text-white font-semibold rounded-full shadow-md hover:shadow-lg hover:shadow-[#0073B1]/20 transition-all hover:-translate-y-0.5 text-sm sm:text-base whitespace-nowrap"
                >
                  View All
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 flex-wrap justify-center w-full">
                {featuredBuddies.map((buddy, index) => (
                  <BuddyCard key={buddy.id} buddy={buddy} priority={index < 4} />
                ))}
              </div>
              <div className="mt-8 flex justify-center sm:hidden w-full">
                <Link
                  to="/buddies"
                  className="px-6 py-3 bg-[#0073B1] hover:bg-[#005C8E] text-white font-semibold rounded-full shadow-md w-full max-w-[280px] text-center text-[15px]"
                >
                  Show all buddies
                </Link>
              </div>
            </div>
          </section>
        </div>
      </Reveal>
      <Reveal>
        <RecognitionMarquee />
      </Reveal>
      <Reveal>
        <MediaCoverage />
      </Reveal>
      <Reveal id="services-section">
        <ServicesSection />
      </Reveal>
      <Reveal>
        <BenefitsCarousel />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <AppDownloadBanner />
      </Reveal>
      <Reveal>
        <ContactSection />
      </Reveal>
    </>
  )
}
