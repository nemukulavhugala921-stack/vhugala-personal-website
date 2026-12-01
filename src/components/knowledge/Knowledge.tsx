
import { useRef, useState, type ComponentType } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Clock3,
} from 'lucide-react'
import './Knowledge.css'

import UniversityArticle from './articles/UniversityArticle'
import DreamArticle from './articles/DreamArticle'
import SchoolArticle from './articles/SchoolArticle'
import ConfidenceArticle from './articles/ConfidenceArticle'

type Category = 'All' | 'Academic Journey'

type Article = {
  id: number
  title: string
  description: string
  category: Exclude<Category, 'All'>
  readTime: string
  topic: string
}

const articles: Article[] = [
  {
    id: 1,
    title: 'Things I Wish I Knew Before Starting University',
    description:
      'Honest lessons about academic failure, university life, financial exclusion, personal growth and making the most of your university experience.',
    category: 'Academic Journey',
    readTime: '9 lessons',
    topic: 'University Life',
  },
  {
    id: 2,
    title: 'Dare to Dream Beyond What You Have Seen',
    description:
      'A personal story about academic potential, discipline, overcoming inconsistency and discovering what you are capable of achieving.',
    category: 'Academic Journey',
    readTime: 'Personal story',
    topic: 'Academic Growth',
  },
  {
    id: 3,
    title: 'Your School Is Not the Limit of Your World',
    description:
      'Why your environment does not have to define your ambitions, and how exploring opportunities beyond the classroom can change your journey.',
    category: 'Academic Journey',
    readTime: 'Personal reflection',
    topic: 'Opportunities',
  },
  {
    id: 4,
    title: "Work on Your Confidence. Shyness Shouldn't Hold You Back.",
    description:
      'My experience with shyness, stepping outside my comfort zone and gradually developing confidence through new opportunities.',
    category: 'Academic Journey',
    readTime: 'Personal reflection',
    topic: 'Personal Growth',
  },
]

const categories: Category[] = ['All', 'Academic Journey']

const articleComponents: Record<number, ComponentType> = {
  1: UniversityArticle,
  2: DreamArticle,
  3: SchoolArticle,
  4: ConfidenceArticle,
}

function Knowledge() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null)

  const articleRef = useRef<HTMLDivElement | null>(null)
  const hubRef = useRef<HTMLDivElement | null>(null)

  const filteredArticles =
    activeCategory === 'All'
      ? articles
      : articles.filter((article) => article.category === activeCategory)

  const SelectedArticle =
    selectedArticle === null
      ? null
      : articleComponents[selectedArticle] ?? null

  const openArticle = (articleId: number) => {
    setSelectedArticle(articleId)

    requestAnimationFrame(() => {
      articleRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }

  const closeArticle = () => {
    setSelectedArticle(null)

    requestAnimationFrame(() => {
      hubRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }

  if (SelectedArticle) {
    return (
      <section className="knowledge-section" id="knowledge">
        <div className="knowledge-container">
          <div className="knowledge-reading-top" ref={articleRef}>
            <button
              type="button"
              className="knowledge-back-button"
              onClick={closeArticle}
            >
              <ArrowLeft size={17} />
              Back to Knowledge Hub
            </button>
          </div>

          <SelectedArticle />
        </div>
      </section>
    )
  }

  return (
    <section className="knowledge-section" id="knowledge">
      <div className="knowledge-container" ref={hubRef}>
        <div className="knowledge-heading">
          <p className="section-label">05 / KNOWLEDGE HUB</p>
          <h2>
            Sharing what I learn.
            <span> Growing as I go.</span>
          </h2>
          <p>
            A space for personal experiences, honest advice and lessons
            I hope will help other students along their journeys.
          </p>
        </div>

        <div className="knowledge-intro">
          <div className="knowledge-intro-icon">
            <BookOpen size={25} />
          </div>
          <div>
            <h3>Knowledge grows when shared.</h3>
            <p>
              This is a space where I share experiences, lessons and
              perspectives from my academic and personal journey.
            </p>
          </div>
        </div>

        <div className="knowledge-filter-area">
          <div className="knowledge-filter-heading">
            <span>EXPLORE BY CATEGORY</span>
            <span>{filteredArticles.length} articles</span>
          </div>

          <div className="knowledge-filters" aria-label="Filter articles">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category
                    ? 'knowledge-filter active'
                    : 'knowledge-filter'
                }
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="knowledge-grid" aria-live="polite">
          {filteredArticles.map((article) => (
            <article className="knowledge-card" key={article.id}>
              <div className="knowledge-card-top">
                <span className="knowledge-topic">{article.topic}</span>

                <span className="knowledge-card-icon">
                  <GraduationCap size={20} />
                </span>
              </div>

              <p className="knowledge-card-category">{article.category}</p>

              <h3>{article.title}</h3>

              <p className="knowledge-card-description">
                {article.description}
              </p>

              <div className="knowledge-card-footer">
                <span>
                  <Clock3 size={14} />
                  {article.readTime}
                </span>

                <button
                  type="button"
                  className="knowledge-read-button"
                  onClick={() => openArticle(article.id)}
                >
                  Read article
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="knowledge-footer">
          <span>ALWAYS LEARNING. ALWAYS SHARING.</span>
          <p>More articles will be added as the journey continues.</p>
        </div>
      </div>
    </section>
  )
}

export default Knowledge
