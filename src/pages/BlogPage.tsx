import { blogQuestions, cityGuides, supportGuides } from '@/data/blog'
import { Actions, Cards, Links, Opening, Page, Section } from '@/site/blocks'

/** "4. What if …" → `question-4`, "What if …" */
const splitNumber = (title: string) => {
  const [, number, text] = title.match(/^(\d+)\. (.*)$/) ?? ['', '', title]
  return { id: `question-${number}`, text }
}

export default function BlogPage() {
  return (
    <Page>
      <Opening
        art="books"
        badge="Panha Community Guide"
        title="Honest Answers to the Therapy Questions Indians Actually Ask Online"
      >
        <p className="b-lead">
          Before booking a psychologist or talking to someone for the first time, most people end up searching
          late at night on Reddit or Google:{' '}
          <em>
            How much does it really cost? Will they tell my parents? What if the first therapist feels
            awkward?
          </em>{' '}
          Here are clear, practical answers with zero jargon.
        </p>
        <Actions
          items={[
            { label: 'Browse Verified Psychologists', href: '/therapist' },
            { label: 'Find Your Buddy (< 1 Min)', href: '/buddies' },
          ]}
        />
      </Opening>
      <div className="b-wrap b-article">
        <nav aria-label="Panha Community Guide">
          <ol>
            {blogQuestions.map((question) => {
              const { id, text } = splitNumber(question.title)
              return (
                <li key={id}>
                  <a href={`#${id}`}>{text}</a>
                </li>
              )
            })}
          </ol>
        </nav>
        <article>
          {blogQuestions.map((question) => (
            <section key={question.title} id={splitNumber(question.title).id}>
              <h2>{question.title}</h2>
              {question.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </article>
      </div>
      <Section
        tone="wall"
        title="All Support & Counselling Guides"
        text="In-depth, practical guides on anxiety, stress, breakups, student mental health, and online counselling across India."
      >
        <Cards items={supportGuides} cta="Read guide" />
      </Section>
      <Section isSplit title="City-Wise Online Counselling Guides">
        <Links
          items={[
            ...cityGuides,
            { label: 'Student Counselling India', href: '/student-counselling' },
            { label: 'College & University Wellness', href: '/for-organizations/colleges' },
          ]}
        />
      </Section>
    </Page>
  )
}
