
import {
  GraduationCap,
  Trophy,
  Users,
  BookOpen,
  ChevronRight,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import './AcademicJourney.css'

type HighlightGroup = {
  category: string
  icon: LucideIcon
  items: string[]
}

type GalleryPhoto = {
  src: string
  alt: string
  label: string
}

type ChapterBase = {
  id: string
  number: string
  years: string
  school: string
  subtitle: string
  description: string
  reflection: string
}

type SchoolChapter = ChapterBase & {
  type: 'primary' | 'high-school'
  highlights: string[]
  image?: string
  imageAlt?: string
  gallery?: never
}

type UniversityChapter = ChapterBase & {
  type: 'university'
  highlights: HighlightGroup[]
  gallery: GalleryPhoto[]
  image?: never
  imageAlt?: never
}

type Chapter = SchoolChapter | UniversityChapter

const chapters: Chapter[] = [
  {
    id: 'primary',
    number: '01',
    years: '2011 — 2018',
    school: 'Fondwe Primary School',
    subtitle: 'Where curiosity first took shape.',
    description:
      'My educational journey began in Fondwe, where I discovered an early love for learning, competition and sport. These formative years gave me opportunities to challenge myself both inside and outside the classroom.',
    highlights: [
      'One of the youngest Spelling Bee contestants in Grade 2.',
      'Represented my school at provincial level in the Spelling Bee.',
      'Played for Football Team A as a left winger.',
      'Achieved top-student performance in Geography.',
    ],
    reflection: 'Small beginnings. Big ambitions.',
    type: 'primary',
  },
  {
    id: 'high-school',
    number: '02',
    years: '2019 — 2023',
    school: 'Thohoyandou High School',
    subtitle: 'Turning potential into achievement.',
    description:
      'High school was a period of discipline, consistency and academic growth. I worked hard to make the most of every opportunity, culminating in a matric year that remains one of my proudest academic milestones.',
    highlights: [
      'Completed matric in 2023.',
      'Ranked among the top 15 students in the Vhembe East District in the final examinations.',
     
    ],
    reflection:
      'A chapter that taught me the value of consistency and hard work.',
    type: 'high-school',
    image: '/images/thohoyandou-awards.jpg',
    imageAlt: 'Receiving academic certificates and an award at Thohoyandou High School.',
  },
  {
    id: 'university',
    number: '03',
    years: '2024 — 2026',
    school: 'University of Cape Town',
    subtitle: 'The mountain I came to climb.',
    description:
      'I travelled from Fondwe, Limpopo, to Cape Town to pursue a BSc in Computer Science and Computer Engineering. University was not always easy. I encountered setbacks and failures, but they became motivation to improve rather than reasons to give up. Over three years, I grew academically, personally and as a leader.',
    highlights: [
      {
        category: 'Academics',
        icon: BookOpen,
        items: [
          'Pursuing a BSc in Computer Science and Computer Engineering.',
          'Tutor for CSC2001F and CSC2002S under the UCT Computer Science Department.',
        ],
      },
      {
        category: 'Kopano Residence leadership',
        icon: Users,
        items: [
          'First year: Floor Representative.',
          'Second year: Mentor.',
          'Third year: Senior Mentor (Floor Representative Coordinator).',
        ],
      },
      {
        category: 'Community involvement',
        icon: Trophy,
        items: [
          '2026: Sports Representative for the UCT Venda Society.',
        ],
      },
    ],
    reflection:
      'Every setback became part of the climb. Three years of growth, learning and finding my place.',
    type: 'university',
    gallery: [
      {
        src: '/images/kopano-leadership.jpeg',
        alt: 'Kopano Residence leadership team at a recognition event.',
        label: 'Residence leadership',
      },
      {
        src: '/images/kopano-community.jpg',
        alt: 'Kopano Residence community group photograph.',
        label: 'Residence community',
      },
      {
        src: '/images/venda-society.jpg',
        alt: 'Vhugala at a UCT Venda Society event.',
        label: 'Venda Society',
      },
    ],
  },
]

function AcademicJourney() {
  return (
    <section className="journey-section" id="journey">
      <div className="journey-heading">
        <p className="section-eyebrow">02 / THE JOURNEY</p>
        <h2>Every journey starts somewhere.</h2>
        <p className="journey-intro">
          From the classrooms of Fondwe to the University of Cape Town.
          Each chapter has shaped the person I am today.
        </p>
      </div>

      <div className="journey-timeline">
        {chapters.map((chapter) => (
          <article
            className={`journey-chapter journey-chapter--${chapter.type}`}
            key={chapter.id}
          >
            <div className="timeline-marker">
              <span>{chapter.number}</span>
            </div>

            <div className="chapter-content">
              <header className="chapter-header">
                <div>
                  <span className="chapter-years">{chapter.years}</span>
                  <h3>{chapter.school}</h3>
                  <p className="chapter-subtitle">{chapter.subtitle}</p>
                </div>
                <ChevronRight className="chapter-arrow" size={22} />
              </header>

              <div className="chapter-details">
                <p className="chapter-description">
                  {chapter.description}
                </p>

                {chapter.type === 'university' ? (
              <div className="university-highlights">
                {chapter.highlights.map((group) => {
                  const Icon = group.icon

                  return (
                    <div
                      className={`highlight-group ${
                      group.category === 'Kopano Residence leadership'
                        ? 'highlight-group--leadership'
                        : group.category === 'Academics'
                          ? 'highlight-group--academics'
                          : ''
                    }`}
                      key={group.category}
                    >
                      <h4>
                        <Icon size={17} aria-hidden="true" />
                        {group.category}
                      </h4>

                      {group.category === 'Kopano Residence leadership' ? (
                        <div className="leadership-progression">
                          {group.items.map((item, index) => (
                            <div className="leadership-stage" key={item}>
                              <span className="leadership-year">
                                0{index + 1}
                              </span>
                              <p>{item}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ul>
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )
                })}
              </div>
) : (
                  <div className="chapter-achievements">
                    <h4>
                      <Trophy size={17} aria-hidden="true" />
                      Highlights and achievements
                    </h4>
                    <ul>
                      {chapter.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {chapter.type === 'high-school' && (
                  <div className="matric-highlight">
                    <div className="matric-score">
                      <span className="matric-percentage">92%</span>
                      <span className="matric-label">FINAL MATRIC AVERAGE</span>
                    </div>

                    <div className="matric-divider" />

                    <div className="matric-ranking">
                      <span className="matric-rank">3rd</span>
                      <span className="matric-label">IN MY CLASS</span>
                    </div>
                  </div>
                )}

                {chapter.image && (
                  <figure className="chapter-photo">
                    <img
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      loading="lazy"
                    />
                    <figcaption>Memories from Thohoyandou High School</figcaption>
                  </figure>
                )}

                <blockquote className="chapter-reflection">
                  “{chapter.reflection}”
                </blockquote>

                {chapter.gallery && (
                  <div className="chapter-gallery">
                    <h4>
                      <Users size={17} aria-hidden="true" />
                      Beyond the classroom
                    </h4>

                    <div className="gallery-grid">
                      {chapter.gallery.map((photo) => (
                        <figure key={photo.src}>
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                          />
                          <figcaption>{photo.label}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <footer className="journey-footer">
        <GraduationCap size={23} aria-hidden="true" />
        <p>The journey continues.</p>
      </footer>
    </section>
  )
}

export default AcademicJourney
