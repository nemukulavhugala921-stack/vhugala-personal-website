
import { useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  GraduationCap,
  Lightbulb,
  Clock3,
} from 'lucide-react'
import './Knowledge.css'

type Category = 'All' | 'Technical Insights' | 'Academic Journey' | 'Practical Tutorials'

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
    title: 'Understanding Data Structures and Algorithms',
    description:
      'Exploring the foundations of efficient problem-solving, from fundamental data structures to algorithmic thinking.',
    category: 'Technical Insights',
    readTime: 'Coming soon',
    topic: 'Computer Science',
  },
  {
    id: 2,
    title: 'My Journey Through Computer Science at UCT',
    description:
      'Reflections on university life, challenges, personal growth and lessons from studying Computer Science and Computer Engineering.',
    category: 'Academic Journey',
    readTime: 'Coming soon',
    topic: 'University Life',
  },
  {
    id: 3,
    title: 'Learning Memory Management in C++',
    description:
      'Exploring pointers, resource ownership, RAII and why understanding memory matters when writing reliable software.',
    category: 'Technical Insights',
    readTime: 'Coming soon',
    topic: 'C++',
  },
  {
    id: 4,
    title: 'Building an Embedded Game Server',
    description:
      'A look into embedded development, state machines, firmware and serial communication through a practical project.',
    category: 'Practical Tutorials',
    readTime: 'Coming soon',
    topic: 'Embedded Systems',
  },
  {
    id: 5,
    title: 'Preparing for Computer Science Exams',
    description:
      'Lessons on planning revision, practising past papers, identifying knowledge gaps and balancing preparation with rest.',
    category: 'Academic Journey',
    readTime: 'Coming soon',
    topic: 'Study Strategies',
  },
  {
    id: 6,
    title: 'Exploring Machine Learning with LSTMs',
    description:
      'An introduction to encoder-decoder architectures, attention mechanisms and sequence modelling through practical work.',
    category: 'Practical Tutorials',
    readTime: 'Coming soon',
    topic: 'Machine Learning',
  },
]

const categories: Category[] = [
  'All',
  'Technical Insights',
  'Academic Journey',
  'Practical Tutorials',
]

function Knowledge() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')

  const filteredArticles =
    activeCategory === 'All'
      ? articles
      : articles.filter((article) => article.category === activeCategory)

  return (
    <section className="knowledge-section" id="knowledge">
      <div className="knowledge-container">

        <div className="knowledge-heading">
          <p className="section-label">05 / KNOWLEDGE HUB</p>
          <h2>
            Sharing what I learn.
            <span> Growing as I go.</span>
          </h2>
          <p>
            A space for ideas, technical discoveries, practical lessons
            and experiences gathered along my journey in technology.
          </p>
        </div>

        <div className="knowledge-intro">
          <div className="knowledge-intro-icon">
            <BookOpen size={25} />
          </div>
          <div>
            <h3>Knowledge grows when shared.</h3>
            <p>
              Explore topics I'm learning about, projects I'm working on
              and lessons I hope will help other students and developers.
            </p>
          </div>
        </div>

        <div className="knowledge-filter-area">
          <div className="knowledge-filter-heading">
            <span>EXPLORE BY CATEGORY</span>
            <span>{filteredArticles.length} topics</span>
          </div>

          <div className="knowledge-filters" aria-label="Filter topics">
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
                  {article.category === 'Technical Insights' && <Code2 size={20} />}
                  {article.category === 'Academic Journey' && <GraduationCap size={20} />}
                  {article.category === 'Practical Tutorials' && <Lightbulb size={20} />}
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
                <span className="knowledge-coming-soon">
                  Coming soon
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="knowledge-footer">
          <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
          <p>More ideas and articles will be added as the journey continues.</p>
        </div>

      </div>
    </section>
  )
}

export default Knowledge
