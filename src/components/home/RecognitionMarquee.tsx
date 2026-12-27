const badges = [
  {
    id: 'linkedin',
    element: (
      <div className="flex items-center gap-3 bg-gradient-to-br from-[#f8faff] to-white rounded-2xl shadow-[0_8px_30px_rgba(10,102,194,0.08)] border border-[#0A66C2]/15 px-6 py-4 h-[76px] min-w-max transition-all duration-300">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="#0A66C2"
          className="w-[42px] h-[42px] drop-shadow-sm"
        >
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
        <div className="flex flex-col text-left justify-center pl-1">
          <span className="text-[10px] font-black text-[#0A66C2]/80 tracking-widest uppercase mb-0.5">
            LINKEDIN
          </span>
          <span className="text-[15px] font-bold text-slate-800 leading-tight whitespace-nowrap">
            Top 10 Mental Health Startup
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'dpiit',
    element: (
      <div className="flex items-center justify-center bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 px-7 py-4 h-[76px] min-w-max">
        <img
          src="/image (6).webp"
          alt="DPIIT"
          width={150}
          height={46}
          className="h-[46px] w-auto object-contain"
          onError={(event) => (event.currentTarget.style.display = 'none')}
          loading="lazy"
        />
      </div>
    ),
  },
  {
    id: 'msme',
    element: (
      <div className="flex items-center justify-center bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 px-7 py-4 h-[76px] min-w-max">
        <img
          src="/msme (1).webp"
          alt="MSME"
          width={150}
          height={46}
          className="h-[46px] w-auto object-contain"
          onError={(event) => (event.currentTarget.style.display = 'none')}
          loading="lazy"
        />
      </div>
    ),
  },
  {
    id: 'unlox',
    element: (
      <div className="flex items-center gap-3 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 px-7 py-4 h-[76px] min-w-max">
        <div className="w-[42px] h-[42px] bg-[#3b82f6] rounded-lg flex items-center justify-center text-white font-bold text-2xl leading-none">
          %
        </div>
        <span className="text-[22px] font-black text-slate-800 tracking-tight">UNLOX</span>
      </div>
    ),
  },
  {
    id: 'nasscom',
    element: (
      <div className="flex items-center justify-center bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 px-8 py-4 h-[76px] min-w-max">
        <span className="text-[28px] font-black text-[#dc2626] lowercase tracking-tighter leading-none">
          nasscom
        </span>
      </div>
    ),
  },
  {
    id: 'dtu',
    element: (
      <div className="flex items-center justify-center gap-3 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 px-7 py-4 h-[76px] min-w-max">
        <img
          src="/assets/image.png"
          alt="DTU"
          width={150}
          height={46}
          className="h-[46px] w-auto object-contain"
          onError={(event) => (event.currentTarget.style.display = 'none')}
          loading="lazy"
        />
        <div className="flex flex-col text-left justify-center border-l-2 border-slate-200 pl-3">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">
            Incubated
          </span>
        </div>
      </div>
    ),
  },
  {
    id: 'iimranchi',
    element: (
      <div className="flex items-center justify-center bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 px-8 py-4 h-[76px] min-w-max">
        <div className="flex flex-col items-center justify-center">
          <img
            src="/assets/image copy.png"
            alt="IIM Ranchi"
            width={150}
            height={42}
            className="h-[42px] w-auto object-contain mb-1"
            onError={(event) => (event.currentTarget.style.display = 'none')}
            loading="lazy"
          />
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">VLP</span>
        </div>
      </div>
    ),
  },
]
export default function RecognitionMarquee() {
  return (
    <section className="w-full py-10 relative overflow-hidden border-y border-slate-100 bg-white">
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(to right, #94a3b8 1px, transparent 1px),
            linear-gradient(to bottom, #94a3b8 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
      <div className="relative z-20 flex flex-col gap-6 w-full overflow-hidden">
        <div className="flex w-full overflow-hidden">
          <div className="flex animate-marquee-left whitespace-nowrap items-center gap-5 px-3">
            {[...badges, ...badges].map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              >
                {item.element}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
