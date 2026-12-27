import AppPanel from './components/AppPanel'
import Benefits from './components/Benefits'
import Buddies from './components/Buddies'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Press from './components/Press'
import Reviews from './components/Reviews'
import Services from './components/Services'
import Shell from './components/Shell'
import Stats from './components/Stats'
import Stories from './components/Stories'

/** The professional home page. Its copy lives in `src/shared/content.ts`. */
export default function ProfessionalPage() {
  return (
    <Shell>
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
    </Shell>
  )
}
