import { ArrowUpRight } from 'lucide-react'

const mediaFeatures = [
  {
    id: 'news18',
    name: 'News18 Delhi NCR',
    logo: '/assets/media/logo-news18-clean.svg',
    headline: 'Showcased as a breakthrough student mental health startup at DTU.',
    shortHeadline: 'DTU mental health startup.',
    action: 'Watch broadcast',
    shortAction: 'Watch',
    link: 'https://youtu.be/zSuFZhxdnGI?si=YYMkZyDhV3sSgE27',
  },
  {
    id: 'etv-bharat',
    name: 'ETV Bharat',
    logo: '/assets/media/logo-etv-hd.jpg',
    headline: 'Featured for non-judgmental listening & free counseling support.',
    shortHeadline: 'Free listening & counseling.',
    action: 'Read story',
    shortAction: 'Read',
    link: 'https://www.etvbharat.com/hi/state/service-first-innovation-program-at-dtu-ashish-sood-addressed-students-and-gave-many-important-advices-dls26091906070',
  },
  {
    id: 'delhi-report',
    name: 'Delhi Report',
    logo: '/assets/media/logo-delhi-hd.jpg',
    headline: 'Spotlight on Panha’s 24/7 anonymous emotional safe space for students.',
    shortHeadline: '24/7 anonymous safe space.',
    action: 'Watch feature',
    shortAction: 'Watch',
    link: 'https://www.youtube.com/watch?v=PPannmUEcsg',
  },
]
export default function MediaCoverage() {
  return (
    <section className="w-full py-10 sm:py-14 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-6 sm:mb-8 text-left">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            PANHA is recognised in the media
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-2.5 sm:gap-5 md:gap-6">
          {mediaFeatures.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between bg-white hover:bg-slate-50/60 rounded-xl sm:rounded-2xl border border-slate-200/90 p-2 sm:p-5 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 hover:-translate-y-1"
            >
              <div className="w-full h-20 sm:h-28 md:h-36 flex items-center justify-center mb-2 sm:mb-4 transition-transform duration-200 group-hover:scale-[1.03]">
                <img
                  src={item.logo}
                  alt={item.name}
                  width={340}
                  height={160}
                  className="max-h-18 sm:max-h-26 md:max-h-34 w-auto max-w-full object-contain mix-blend-multiply"
                  loading="lazy"
                />
              </div>
              <p className="text-[10px] sm:text-xs md:text-[13px] font-medium text-slate-700 leading-snug sm:leading-relaxed group-hover:text-slate-900 transition-colors mb-2 sm:mb-4">
                <span className="sm:hidden">{item.shortHeadline}</span>
                <span className="hidden sm:inline">{item.headline}</span>
              </p>
              <div className="pt-1.5 sm:pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-xs font-semibold text-[#0073B1]">
                <span className="truncate sm:hidden">{item.shortAction}</span>
                <span className="truncate hidden sm:inline">{item.action}</span>
                <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
