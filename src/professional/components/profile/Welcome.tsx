import type { ReactNode } from 'react'
import { BadgeCheck, Check, Share2 } from 'lucide-react'
import { useShareLink } from '@/hooks/useShareLink'
import { share } from '@/profile/content'
import { scene } from '../../assets'

interface WelcomeProps {
  copy: {
    title: string
    role: string
    status: string
    statusNote: string
    verified: string
    bio: string
    photo: string
    photoAlt: string
  }
  children: ReactNode
}

/** The person stands in the arch of the room from the home page, and the second chair is theirs. */
export default function Welcome({ copy, children }: WelcomeProps) {
  const { isCopied, shareLink } = useShareLink()
  return (
    <section className="pr-welcome">
      <div className="pr-welcome-copy">
        <div className="pr-welcome-status">
          <p>
            <span className="pr-live">{copy.status}</span> <span>{copy.statusNote}</span>
          </p>
          <button type="button" className="pr-share" title={share.title} onClick={shareLink}>
            {isCopied ? <Check size="1.0625rem" /> : <Share2 size="1.0625rem" />}
            <span aria-live="polite">{isCopied ? share.done : share.label}</span>
          </button>
        </div>
        <h1>{copy.title}</h1>
        <p className="pr-welcome-role">{copy.role}</p>
        <p className="pr-welcome-bio">{copy.bio}</p>
        {children}
      </div>
      <div className="pr-welcome-room">
        <div className="pr-welcome-view">
          <img className="pr-welcome-photo" src={copy.photo} alt={copy.photoAlt} fetchPriority="high" />
          <img className="pr-welcome-arch" src={scene('arch')} alt="" />
        </div>
        <p className="pr-welcome-verified">
          <BadgeCheck size="1.25rem" strokeWidth={1.9} />
          {copy.verified}
        </p>
      </div>
    </section>
  )
}
