import { ArrowRight, Play } from 'lucide-react'
import { Link } from 'react-router'
import { videoStories } from '@/data/videos'

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="max-w-3xl space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            See Panha in Action — Community Videos
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Real moments and perspectives from the Panha community on emotional well-being, peer support, and
            finding someone who genuinely listens.
          </p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videoStories.map((story) => (
            <Link
              key={story.slug}
              to={`/videos/${story.slug}`}
              className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
            >
              <div className="relative aspect-[9/14] w-full bg-slate-900 overflow-hidden">
                <img
                  src={story.thumbnailUrl}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/25 backdrop-blur-sm border border-white/40 flex items-center justify-center">
                    <Play className="w-6 h-6 text-white ml-0.5" fill="currentColor" />
                  </div>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <h2 className="text-base font-bold text-slate-900 group-hover:text-[#0073B1]">
                    {story.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">{story.description}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0073B1]">
                  {'Watch Story '}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
