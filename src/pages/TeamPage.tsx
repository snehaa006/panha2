const teams = [
  {
    title: 'Buddy Team',
    images: [
      {
        src: '/compressed/panha-peer-support-buddy-team.png',
        alt: 'Panha Trained Peer Support Buddy Team in India',
      },
      {
        src: '/compressed/panha-peer-support-buddy-team-2.jpg',
        alt: 'Panha Peer Listener Buddy Community Event',
      },
    ],
    description: 'Our dedicated Buddy Team provides continuous support and guidance to our community.',
    category: 'Buddies',
  },
]
export default function TeamPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF8]">
      <section className="pt-6 pb-16 md:pt-8 md:pb-24 relative overflow-hidden font-sans">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 mb-16 md:mb-20">
            <div className="w-full lg:w-5/12 flex flex-col justify-center px-4 lg:px-0">
              <h1 className="text-[2.5rem] md:text-6xl lg:text-[4rem] font-medium text-[#222222] tracking-tight leading-[1.1] mb-6">
                {'Meet the '}
                <br />
                {'Panha '}
                <span className="bg-[#E55B3C] text-white px-3 py-1 inline-block -ml-1 rounded-sm font-semibold">
                  team
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 max-w-md mt-2 font-light">
                Meet the people who are determined to solve global mental health at scale.
              </p>
            </div>
            <div className="w-full lg:w-7/12">
              <img
                src="/compressed/panha-iims-core-team.webp"
                alt="Panha Core Team and Leadership in India"
                className="w-full h-auto rounded-2xl shadow-md border border-slate-100"
              />
            </div>
          </div>
          <div className="space-y-20 md:space-y-32 pb-24">
            {teams.map((item, index) =>
              item.title === 'Buddy Team' ? (
                <figure key={index} className="flex flex-col items-center justify-center gap-10 w-full pt-2">
                  <div className="flex flex-col md:flex-row gap-4 md:gap-8 w-full justify-between items-center order-2 md:order-1">
                    {item.images.map((item2, index2) => (
                      <img
                        key={index2}
                        src={item2.src}
                        alt={item2.alt}
                        className="w-full md:w-[48%] lg:w-[49%] h-auto rounded-2xl shadow-lg border border-slate-200 hover:scale-[1.02] transition-transform duration-500 cursor-pointer"
                      />
                    ))}
                  </div>
                  <figcaption className="w-full flex flex-col items-center text-center px-1 md:px-0 order-1 md:order-2">
                    <div className="inline-block text-[#E55B3C] font-semibold tracking-widest uppercase text-xs mb-3">
                      {item.category}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] sm:text-lg text-slate-600 font-light leading-relaxed w-[98%] sm:max-w-2xl mx-auto px-0">
                      {item.description}
                    </p>
                  </figcaption>
                </figure>
              ) : (
                <div
                  key={index}
                  className={`flex flex-col ${index % 2 != 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16`}
                >
                  <div className="w-full md:w-1/2">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-md border border-slate-100 bg-white group cursor-pointer">
                      <img
                        src={item.images?.[0]?.src || '/compressed/panha-iims-core-team.webp'}
                        alt={item.images?.[0]?.alt || `Panha ${item.title}`}
                        className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 flex flex-col justify-center px-4 md:px-0">
                    <div className="inline-block text-[#E55B3C] font-semibold tracking-widest uppercase text-xs mb-3">
                      {item.category}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-lg text-slate-600 font-light leading-relaxed max-w-lg">
                      {item.description}
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
