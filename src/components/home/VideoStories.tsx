import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ChevronRight, Play, Volume2, VolumeX } from 'lucide-react'
import { videoStories } from '@/data/videos'
import type { VideoStory } from '@/lib/types'

interface StoryCardProps {
  story: VideoStory
  index: number
  isActive: boolean
  isMuted: boolean
  isGlobalAudioActive: boolean
  onIntersection: (index: number, ratio: number, isIntersecting: boolean) => void
  onToggleAudio: (index: number) => void
  registerVideo: (index: number, element: HTMLVideoElement | null) => void
}

function StoryCard({
  story,
  index,
  isActive,
  isMuted,
  isGlobalAudioActive,
  onIntersection,
  onToggleAudio,
  registerVideo,
}: StoryCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const [hasError, setHasError] = useState(false)
  const thumbnail = story.thumbnailUrl
  const attachVideo = useCallback(
    (element: HTMLVideoElement | null) => {
      videoRef.current = element
      registerVideo(index, element)
    },
    [index, registerVideo],
  )
  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        const isIntersecting = entry.isIntersecting
        const ratio = entry.intersectionRatio ?? 0
        setIsInView(isIntersecting && ratio >= 0.6)
        if (isIntersecting) setHasEntered(true)
        onIntersection(index, ratio, isIntersecting)
      },
      {
        threshold: [0, 0.25, 0.5, 0.6, 0.75, 1],
        rootMargin: '100px',
      },
    )
    observer.observe(card)
    return () => observer.disconnect()
  }, [index, onIntersection])
  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = isMuted
  }, [isMuted])
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let isCurrent = true
    const isBlockedByOther = isGlobalAudioActive && isMuted
    if (!isInView || isBlockedByOther) {
      video.pause()
      return
    }
    const handleCanPlay = () => {
      if (isCurrent) video.play().catch(() => {})
    }
    video.play().catch(() => {
      if (isCurrent)
        video.addEventListener('canplay', handleCanPlay, {
          once: true,
        })
    })
    return () => {
      isCurrent = false
      video.removeEventListener('canplay', handleCanPlay)
    }
  }, [isInView, isGlobalAudioActive, isMuted])
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
        delay: 0.1 * index,
        ease: 'easeOut',
      }}
      viewport={{
        once: true,
        margin: '-50px',
      }}
      data-reel-card="true"
      className={`relative flex-shrink-0 w-[65vw] max-w-[260px] md:w-[320px] md:max-w-none h-[380px] md:h-[540px] rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-out snap-center will-change-transform group
        ${isActive ? 'shadow-2xl ring-[3px] ring-primary scale-100 z-10 opacity-100' : 'shadow-lg scale-[0.92] opacity-70 hover:opacity-90'}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(event) => {
        event.stopPropagation()
        onToggleAudio(index)
      }}
      ref={cardRef}
    >
      {thumbnail && !hasError && (
        <img
          src={thumbnail}
          alt={story.title}
          title={story.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <video
        ref={attachVideo}
        src={story.videoUrl}
        poster={story.thumbnailUrl}
        aria-label={story.title}
        className="absolute inset-0 w-full h-full object-cover bg-black/5"
        loop
        playsInline
        muted={isMuted}
        preload={hasEntered ? 'metadata' : 'none'}
        onError={() => setHasError(true)}
      >
        <track kind="captions" srcLang="en" label="English" default={false} />
      </video>
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-90'}`}
      />
      <div
        className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-500 ${isMuted ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 shadow-[0_0_30px_rgba(0,0,0,0.2)]">
          <Play className="w-8 h-8 md:w-10 md:h-10 text-white/90 ml-1 md:ml-2" fill="currentColor" />
        </div>
      </div>
      {(isHovered || !isMuted) && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          className="absolute top-4 right-4 bg-black/50 p-2 rounded-full backdrop-blur-sm"
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-white drop-shadow-md" />
          ) : (
            <Volume2 className="w-5 h-5 text-white drop-shadow-md" />
          )}
        </motion.div>
      )}
      <div
        className={`absolute bottom-0 left-0 right-0 p-6 pt-12 text-white transition-transform duration-500 ${isActive ? 'translate-y-0' : 'translate-y-2'}`}
      >
        <p className="text-base md:text-lg font-medium mb-3 leading-snug drop-shadow-md">"{story.quote}"</p>
        <div className="flex items-center justify-between gap-2">
          <div
            className={`w-12 h-1 bg-primary rounded-full transition-all duration-500 ${isActive ? 'w-16 opacity-100' : 'w-8 opacity-0'}`}
          />
          <Link
            to={`/videos/${story.slug}`}
            onClick={(event) => event.stopPropagation()}
            className="text-[11px] font-semibold text-white/90 hover:text-white bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded-full backdrop-blur-xs transition-colors"
            aria-label={`Watch full video: ${story.title}`}
          >
            Watch story →
          </Link>
        </div>
      </div>
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white">
          <p className="text-sm font-medium">Video unavailable</p>
        </div>
      )}
    </motion.div>
  )
}
export default function VideoStories() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeIndexRef = useRef(activeIndex)
  useEffect(() => {
    activeIndexRef.current = activeIndex
  }, [activeIndex])
  const [audibleIndex, setAudibleIndex] = useState<number | null>(null)
  const [showSwipeHint, setShowSwipeHint] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const hintHandledRef = useRef(false)
  const hintCleanupRef = useRef<(() => void) | null>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const videosRef = useRef<(HTMLVideoElement | null)[]>([])
  const ratiosRef = useRef<number[]>([])
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStartX, setDragStartX] = useState(0)
  const [dragScrollLeft, setDragScrollLeft] = useState(0)
  const registerVideo = useCallback((videoIndex: number, videoElement: HTMLVideoElement | null) => {
    videosRef.current[videoIndex] = videoElement
  }, [])
  const handleIntersection = useCallback((cardIndex: number, ratio: number, isIntersecting: boolean) => {
    ratiosRef.current[cardIndex] = isIntersecting ? ratio : 0
    const ratios = ratiosRef.current
    let bestIndex = -1
    let bestRatio = 0
    for (let i = 0; i < ratios.length; i++) {
      const candidate = ratios[i] ?? 0
      if (candidate > bestRatio) {
        bestRatio = candidate
        bestIndex = i
      }
    }
    const currentRatio = ratios[activeIndexRef.current] ?? 0
    if (bestIndex >= 0 && bestRatio >= 0.6) {
      if (currentRatio >= 0.6 && bestRatio - currentRatio < 0.1) return
      setActiveIndex(bestIndex)
    }
  }, [])
  const toggleAudio = useCallback((nextIndex: number) => {
    setActiveIndex(nextIndex)
    const scroller = scrollerRef.current
    if (scroller) {
      const target = scroller.querySelectorAll<HTMLElement>('[data-reel-card="true"]')[nextIndex]
      if (target) {
        const left = target.offsetLeft - scroller.offsetWidth / 2 + target.offsetWidth / 2
        scroller.scrollTo({
          left: left,
          behavior: 'smooth',
        })
      }
    }
    setAudibleIndex((prev) => {
      const willUnmute = prev !== nextIndex
      videosRef.current.forEach((item, index) => {
        if (item) item.muted = !(willUnmute && index === nextIndex)
      })
      return willUnmute ? nextIndex : null
    })
  }, [])
  const updateScrollState = useCallback(() => {
    const scroller = scrollerRef.current
    if (scroller) {
      setCanScrollRight(scroller.scrollWidth - (scroller.scrollLeft + scroller.clientWidth) > 4)
      setCanScrollLeft(scroller.scrollLeft > 4)
    }
  }, [])
  useEffect(() => {
    updateScrollState()
    const scroller = scrollerRef.current
    if (!scroller) return
    const handleScroll = () => updateScrollState()
    scroller.addEventListener('scroll', handleScroll, {
      passive: true,
    })
    window.addEventListener('resize', handleScroll)
    return () => {
      scroller.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [updateScrollState])
  const scrollNext = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const cardWidth = scroller.querySelector('[data-reel-card="true"]')?.getBoundingClientRect().width ?? 320
    scroller.scrollBy({
      left: cardWidth + 24,
      behavior: 'smooth',
    })
  }, [])
  const scrollPrevious = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const cardWidth = scroller.querySelector('[data-reel-card="true"]')?.getBoundingClientRect().width ?? 320
    scroller.scrollBy({
      left: -(cardWidth + 24),
      behavior: 'smooth',
    })
  }, [])
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    try {
      if (!window.matchMedia('(max-width: 767px)').matches) return
    } catch {
      return
    }
    const SWIPE_HINT_KEY = 'panha_reel_swipe_hint_seen'
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !((entry.intersectionRatio ?? 0) < 0.25) && !hintHandledRef.current) {
          hintHandledRef.current = true
          try {
            if (window.localStorage.getItem(SWIPE_HINT_KEY) === '1') return
            setShowSwipeHint(true)
            const scroller = scrollerRef.current
            const dismissHint = () => {
              try {
                window.localStorage.setItem(SWIPE_HINT_KEY, '1')
              } catch {}
              setShowSwipeHint(false)
              hintCleanupRef.current?.()
              hintCleanupRef.current = null
            }
            const handleSwipe = () => {
              if (scroller && scroller.scrollLeft > 10) dismissHint()
            }
            scroller?.addEventListener('scroll', handleSwipe, {
              passive: true,
            })
            const timeout = window.setTimeout(dismissHint, 6e3)
            hintCleanupRef.current = () => {
              window.clearTimeout(timeout)
              scroller?.removeEventListener('scroll', handleSwipe)
            }
          } catch {}
        }
      },
      {
        threshold: [0, 0.25, 0.5, 1],
      },
    )
    observer.observe(section)
    return () => {
      hintCleanupRef.current?.()
      hintCleanupRef.current = null
      observer.disconnect()
    }
  }, [])
  return (
    <section
      ref={sectionRef}
      className="pt-2 md:pt-4 pb-0 md:pb-16 px-4 bg-gradient-to-b from-white via-blue-50 to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          viewport={{
            once: true,
          }}
          className="text-center mb-3 md:mb-6"
        >
          <h2 className="text-2xl sm:text-[26px] md:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            {'See '}
            <span className="text-primary">Panha</span>
            {' in Action'}
          </h2>
        </motion.div>
        <div className="relative">
          <div className="relative group/reel">
            <button
              type="button"
              aria-label="Previous video"
              onClick={scrollPrevious}
              disabled={!canScrollLeft}
              className={`absolute left-2 md:-left-6 top-1/2 -translate-y-1/2 z-20 h-12 w-12 md:h-14 md:w-14 rounded-full bg-white/90 shadow-xl border border-gray-100 flex items-center justify-center text-gray-800 transition-all duration-300 disabled:opacity-0 disabled:scale-90 hover:bg-white hover:scale-110 hover:text-primary ${!canScrollLeft ? 'pointer-events-none' : ''}`}
            >
              <ChevronRight className="h-6 w-6 md:h-8 md:w-8 rotate-180" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              aria-label="Next video"
              onClick={scrollNext}
              disabled={!canScrollRight}
              className={`absolute right-2 md:-right-6 top-1/2 -translate-y-1/2 z-20 h-12 w-12 md:h-14 md:w-14 rounded-full bg-white/90 shadow-xl border border-gray-100 flex items-center justify-center text-gray-800 transition-all duration-300 disabled:opacity-0 disabled:scale-90 hover:bg-white hover:scale-110 hover:text-primary ${!canScrollRight ? 'pointer-events-none' : ''}`}
            >
              <ChevronRight className="h-6 w-6 md:h-8 md:w-8" strokeWidth={2.5} />
            </button>
            {showSwipeHint && (
              <>
                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="md:hidden pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 z-10"
                >
                  <motion.div
                    aria-hidden
                    animate={{
                      x: [0, 6, 0],
                    }}
                    transition={{
                      duration: 1.1,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="h-9 w-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center"
                  >
                    <ChevronRight className="h-5 w-5 text-white" />
                  </motion.div>
                </motion.div>
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 6,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="md:hidden pointer-events-none absolute left-1/2 -translate-x-1/2 -top-2 z-10"
                >
                  <div className="rounded-full bg-black/50 text-white text-xs font-medium px-3 py-1 backdrop-blur-sm">
                    Swipe to see more
                  </div>
                </motion.div>
              </>
            )}
            <div
              ref={scrollerRef}
              onMouseDown={(event) => {
                if (scrollerRef.current) {
                  setIsDragging(true)
                  setDragStartX(event.pageX - scrollerRef.current.offsetLeft)
                  setDragScrollLeft(scrollerRef.current.scrollLeft)
                }
              }}
              onMouseMove={(event) => {
                if (!isDragging || !scrollerRef.current) return
                event.preventDefault()
                const pointerX = event.pageX - scrollerRef.current.offsetLeft
                scrollerRef.current.scrollLeft = dragScrollLeft - (pointerX - dragStartX) * 2
              }}
              onMouseUp={() => {
                setIsDragging(false)
              }}
              onMouseLeave={() => {
                setIsDragging(false)
              }}
              style={{
                scrollSnapType: 'x mandatory',
                scrollBehavior: 'smooth',
              }}
              className="overflow-x-auto scrollbar-none cursor-grab active:cursor-grabbing px-4 md:px-12 py-2 md:py-8"
            >
              <div className="flex gap-6 w-max mx-auto">
                {videoStories.map((item, index) => (
                  <StoryCard
                    key={index}
                    story={item}
                    index={index}
                    isActive={activeIndex === index}
                    isMuted={audibleIndex !== index}
                    isGlobalAudioActive={audibleIndex !== null}
                    onIntersection={handleIntersection}
                    onToggleAudio={toggleAudio}
                    registerVideo={registerVideo}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
