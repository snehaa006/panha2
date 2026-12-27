import { Toaster } from 'sonner'
import Seo from '@/components/common/Seo'
import { useBodyClass } from '@/hooks/useBodyClass'
import { useScrollToLocation } from '@/hooks/useScrollToLocation'
import './professional.css'
import AppPanel from './components/AppPanel'
import Benefits from './components/Benefits'
import Buddies from './components/Buddies'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Press from './components/Press'
import Reviews from './components/Reviews'
import Services from './components/Services'
import Stats from './components/Stats'
import Stories from './components/Stories'
import WhatsAppPill from './components/WhatsAppPill'

/** The professional home page. Its copy lives in `src/shared/content.ts`. */
export default function ProfessionalPage() {
  useScrollToLocation()
  useBodyClass('pr-body')

  return (
    <div className="pr">
      <Seo />
      <Toaster />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Stories />
        <Buddies />
        <Press />
        <Services />
        <Benefits />
        <Reviews />
        <AppPanel />
        <Contact />
      </main>
      <Footer />
      <WhatsAppPill />
    </div>
  )
}
