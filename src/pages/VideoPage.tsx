import { ArrowLeft, ArrowRight, Play, ShieldCheck } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { videoStories } from '@/data/videos'
import NotFoundPage from '@/pages/NotFoundPage'

export default function VideoPage() {
  const { slug } = useParams()
  const video = videoStories.find((story) => story.slug === slug)
  if (!video) return <NotFoundPage />
  const otherStories = videoStories.filter((story) => story.slug !== slug)

  return (
    <main className="min-h-screen bg-slate-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/videos"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0073B1] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            All Community Stories
          </Link>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-bold text-[#0073B1]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Panha Community Story
          </span>
        </div>
        <article className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 sm:p-8 space-y-6">
          <header className="space-y-2 text-center max-w-2xl mx-auto">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {video.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 italic">“{video.quote}”</p>
          </header>
          <div className="w-full max-w-[360px] mx-auto rounded-3xl overflow-hidden bg-black shadow-xl ring-1 ring-slate-200 aspect-[9/16]">
            <video
              key={video.slug}
              src={video.videoUrl}
              poster={video.thumbnailUrl}
              controls
              playsInline
              preload="metadata"
              aria-label={video.title}
              className="w-full h-full object-cover"
            >
              <track kind="captions" srcLang="en" label="English" default={false} />
            </video>
          </div>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl mx-auto text-center">
            {video.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/buddies"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0073B1] hover:bg-[#005C8E] text-white font-bold text-sm transition-colors"
            >
              <span>Talk to a Buddy Anonymously</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/therapist"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-sm transition-colors"
            >
              <span>Book a Psychologist</span>
            </Link>
          </div>
        </article>
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">More Panha Community Stories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherStories.map((story) => (
              <Link
                key={story.slug}
                to={`/videos/${story.slug}`}
                className="group flex items-center gap-4 bg-white rounded-2xl border border-slate-200/80 p-3 hover:border-[#0073B1]/40 hover:shadow-md transition-all"
              >
                <div className="relative w-16 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={story.thumbnailUrl}
                    alt={story.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <Play className="w-5 h-5 text-white" fill="currentColor" />
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0073B1] line-clamp-2">
                    {story.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 italic">“{story.quote}”</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
