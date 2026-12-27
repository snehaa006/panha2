function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 512" fill="currentColor" className={className} aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  )
}
function PlayStoreIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        d="M4.693 2.1c-.2.22-.32.553-.32.977v17.846c0 .424.12.757.32.977l.067.062 10.05-10.05v-.13l-10.05-10.05-.067.068z"
        fill="#00E676"
      />
      <path
        d="M18.17 15.027l-3.433-3.433v-.92l3.433-3.433 3.568 2.034c1.02.58 1.02 1.53 0 2.112l-3.568 2.034a.12.12 0 0 1-.13-.024z"
        fill="#FFC800"
      />
      <path
        d="M18.3 9.47L14.737 13.033l-10.044-10.044c.424-.424 1.11-.476 1.823-.07L18.3 9.47z"
        fill="#FF3A44"
      />
      <path d="M4.693 21.9c.713.406 1.4.354 1.823-.07l11.784-6.55-3.568-3.568-10.04 10.188z" fill="#00C1FF" />
    </svg>
  )
}
export default function AppDownloadBanner() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8 sm:my-14">
      <div className="rounded-3xl bg-gradient-to-br from-[#0073B1] via-[#005E91] to-[#00476E] text-white p-6 sm:p-8 md:p-10 lg:p-12 border border-blue-400/20 shadow-2xl relative overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-25 blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(56,189,248,0.3) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
          <div className="max-w-xl space-y-3 sm:space-y-4 shrink-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
              Connect on the Panha App
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed font-normal max-w-lg">
              Talk to caring buddy and psychologist.
            </p>
            <div className="pt-1 sm:pt-2">
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-4">
                <a
                  href="https://apps.apple.com/in/app/panha-youre-not-alone/id6788672541"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 p-3 sm:px-6 sm:py-3.5 rounded-2xl bg-black hover:bg-slate-900 border border-white/20 text-white shadow-xl transition-all active:scale-95 hover:-translate-y-0.5 group"
                >
                  <AppleIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0 group-hover:scale-105 transition-transform" />
                  <div className="text-left leading-tight">
                    <p className="text-[9px] sm:text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                      Download on
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white tracking-tight">App Store</p>
                  </div>
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.panhacare.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 p-3 sm:px-6 sm:py-3.5 rounded-2xl bg-black hover:bg-slate-900 border border-white/20 text-white shadow-xl transition-all active:scale-95 hover:-translate-y-0.5 group"
                >
                  <PlayStoreIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 group-hover:scale-105 transition-transform" />
                  <div className="text-left leading-tight">
                    <p className="text-[9px] sm:text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                      GET IT ON
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-white tracking-tight">Google Play</p>
                  </div>
                </a>
              </div>
            </div>
            <div className="pt-2 border-t border-white/10">
              <p className="text-sm sm:text-base font-bold text-white tracking-tight">
                {'You are not alone. '}
                <span className="font-normal text-blue-100">Just one call away.</span>
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center lg:justify-end relative shrink-0 pt-4 lg:pt-0 overflow-visible">
            <div className="relative flex items-center justify-center h-[240px] sm:h-[280px] md:h-[310px] select-none">
              <div className="relative transform -rotate-8 translate-x-6 sm:translate-x-10 hover:rotate-0 hover:-translate-y-3 hover:z-30 transition-all duration-500 ease-out z-0 cursor-pointer group">
                <img
                  src="/assets/phone-topics.png"
                  alt="Panha Topics Selection Screen Mockup"
                  loading="lazy"
                  className="h-[200px] sm:h-[240px] md:h-[270px] w-auto filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.55)] object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="relative transform -rotate-2 hover:rotate-0 hover:-translate-y-4 hover:z-40 transition-all duration-500 ease-out z-10 cursor-pointer group">
                <img
                  src="/assets/phone-privacy.png"
                  alt="Panha Anonymous Privacy iPhone Mockup"
                  loading="lazy"
                  className="h-[220px] sm:h-[260px] md:h-[295px] w-auto filter drop-shadow-[0_25px_45px_rgba(0,0,0,0.65)] object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="relative transform rotate-7 -translate-x-6 sm:-translate-x-10 hover:rotate-0 hover:-translate-y-3 hover:z-30 transition-all duration-500 ease-out z-20 cursor-pointer group">
                <img
                  src="/assets/phone-call.png"
                  alt="Panha Live Call iPhone Mockup"
                  loading="lazy"
                  className="h-[200px] sm:h-[240px] md:h-[270px] w-auto filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.55)] object-contain group-hover:scale-105 transition-transform"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
