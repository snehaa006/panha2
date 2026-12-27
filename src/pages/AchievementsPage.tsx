import { Opening, Page, Photo, Section } from '@/site/blocks'

const achievements = [
  {
    title: 'Founder Achievements',
    src: '/compressed/panha-founder-achievement.jpg',
    alt: 'Panha Founder Entrepreneurial Achievement and Media Recognition',
    text: 'Coming in news for outstanding entrepreneurial journey.',
    label: 'Media',
  },
  {
    title: 'Expert Psychologist Team',
    src: '/compressed/panha-gold-medalist-psychologist-team.webp',
    alt: 'Panha Gold Medalist Psychologists and Counselling Team in India',
    text: 'Our initiatives are guided by Gold Medalist Psychologists, ensuring the highest quality of care and support.',
    label: 'Excellence',
  },
  {
    title: 'Delhi Police Webinar',
    src: '/compressed/panha-delhi-police-mental-health-webinar.webp',
    alt: 'Panha and Delhi Police Mental Health Awareness Webinar',
    text: 'Partnering with Delhi Police to conduct impactful webinars and mental health awareness drives for the community.',
    label: 'Buddies',
  },
  {
    title: 'Community Recognition',
    src: '/compressed/panha-delhi-police-community-award.webp',
    alt: 'Panha Honored by Delhi Police for Community Mental Wellness',
    text: 'Honored with an award from the Delhi Police for our dedicated efforts in community mental wellness.',
    label: 'Buddies',
  },
  {
    title: 'Top 10 Startup',
    src: '/compressed/panha-top-10-linkedin-mental-health-startup.jpg',
    alt: 'Panha Named Top 10 Mental Health Startup on LinkedIn',
    text: 'Top 10 Mental health startup on LinkedIn in terms of LinkedIn growth.',
    label: 'Recognition',
  },
]

export default function AchievementsPage() {
  return (
    <Page current="About Us">
      <Opening art="medal" title="Our Achievements">
        <p className="b-lead">
          Discover the milestones and recognition Panha has received on our journey to transform mental
          healthcare.
        </p>
      </Opening>
      <Section>
        <div className="b-photos">
          {achievements.map((achievement) => (
            <Photo key={achievement.title} {...achievement} />
          ))}
        </div>
      </Section>
    </Page>
  )
}
