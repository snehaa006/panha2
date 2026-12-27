const achievements = [
  {
    title: 'Founder Achievements',
    image: '/compressed/panha-founder-achievement.jpg',
    alt: 'Panha Founder Entrepreneurial Achievement and Media Recognition',
    description: 'Coming in news for outstanding entrepreneurial journey.',
    category: 'Media',
  },
  {
    title: 'Expert Psychologist Team',
    image: '/compressed/panha-gold-medalist-psychologist-team.webp',
    alt: 'Panha Gold Medalist Psychologists and Counselling Team in India',
    description:
      'Our initiatives are guided by Gold Medalist Psychologists, ensuring the highest quality of care and support.',
    category: 'Excellence',
  },
  {
    title: 'Delhi Police Webinar',
    image: '/compressed/panha-delhi-police-mental-health-webinar.webp',
    alt: 'Panha and Delhi Police Mental Health Awareness Webinar',
    description:
      'Partnering with Delhi Police to conduct impactful webinars and mental health awareness drives for the community.',
    category: 'Buddies',
  },
  {
    title: 'Community Recognition',
    image: '/compressed/panha-delhi-police-community-award.webp',
    alt: 'Panha Honored by Delhi Police for Community Mental Wellness',
    description:
      'Honored with an award from the Delhi Police for our dedicated efforts in community mental wellness.',
    category: 'Buddies',
  },
  {
    title: 'Top 10 Startup',
    image: '/compressed/panha-top-10-linkedin-mental-health-startup.jpg',
    alt: 'Panha Named Top 10 Mental Health Startup on LinkedIn',
    description: 'Top 10 Mental health startup on LinkedIn in terms of LinkedIn growth.',
    category: 'Recognition',
  },
]
export default function AchievementsPage() {
  return (
    <div className="min-h-screen bg-[#FDFCF8]">
      <section className="pt-4 pb-16 md:py-24 relative overflow-hidden font-sans">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 mb-16 md:mb-20 mt-0 md:mt-8">
            <div className="w-full lg:w-5/12 flex flex-col justify-center order-2 lg:order-1 px-4 lg:px-0">
              <h1 className="text-[2.5rem] md:text-6xl lg:text-[4rem] font-medium text-[#222222] tracking-tight leading-[1.1] mb-6">
                {'Our '}
                <br />
                <span className="bg-[#E55B3C] text-white px-3 py-1 inline-block -ml-1 rounded-sm font-semibold">
                  Achievements
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 max-w-md mt-2 font-light mb-6">
                Discover the milestones and recognition Panha has received on our journey to transform mental
                healthcare.
              </p>
              <div className="border-t border-slate-200 pt-6 mt-2">
                <div className="inline-block text-[#E55B3C] font-semibold tracking-widest uppercase text-xs mb-3">
                  RECOGNITION
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-[#222222] tracking-tight mb-3">
                  Top 10 Startup
                </h3>
                <p className="text-base md:text-lg text-slate-600 max-w-md font-light">
                  Top 10 Mental health startup on LinkedIn in terms of LinkedIn growth.
                </p>
              </div>
            </div>
            <div className="hidden md:flex w-full lg:w-7/12 order-1 lg:order-2 items-center justify-center lg:pl-10">
              <img
                src="/compressed/panha-top-10-linkedin-mental-health-startup.jpg"
                alt="Panha Named Top 10 Mental Health Startup on LinkedIn"
                width={240}
                height={320}
                className="w-1/2 md:w-1/3 max-w-[200px] lg:max-w-[240px] h-auto drop-shadow-lg rounded-xl"
              />
            </div>
          </div>
          <div className="space-y-20 md:space-y-32 pb-24">
            {achievements.map((item, index) => (
              <figure
                key={index}
                className={`flex flex-col ${index % 2 != 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16`}
              >
                <div className="w-full md:w-1/2">
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-md border border-slate-100 bg-white group cursor-pointer">
                    <img
                      src={item.image || ''}
                      alt={item.alt}
                      className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                </div>
                <figcaption className="w-full md:w-1/2 flex flex-col justify-center px-4 md:px-0">
                  <div className="inline-block text-[#E55B3C] font-semibold tracking-widest uppercase text-xs mb-3">
                    {item.category}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-lg text-slate-600 font-light leading-relaxed max-w-lg">
                    {item.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
