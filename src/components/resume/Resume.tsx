import {
  Download,
  Eye,
  Code2,
  BrainCircuit,
  Cpu,
  Users,
  GraduationCap,
  BriefcaseBusiness,
  ExternalLink,
} from 'lucide-react'

import './Resume.css'

const skills = [
  {
    category: 'Programming',
    items: ['Python', 'Java', 'C', 'C++', 'SQL'],
  },
  {
    category: 'Software Engineering',
    items: ['Object-Oriented Programming', 'Data Structures & Algorithms', 'Debugging', 'Testing'],
  },
  {
    category: 'Web & Databases',
    items: ['HTML', 'CSS', 'MySQL'],
  },
  {
    category: 'Machine Learning',
    items: ['PyTorch', 'NumPy', 'pandas', 'LSTM Networks', 'Attention Mechanisms'],
  },
  {
    category: 'Tools & Embedded',
    items: ['Git', 'VS Code', 'STM32', 'ARM Cortex-M'],
  },
]

const experiences = [
  {
    role: 'Computer Science Tutor',
    organisation: 'University of Cape Town',
    period: 'February 2026 – Present',
    description:
      'Tutor second-year Computer Science students in algorithms, data structures and programming.',
  },
  {
    role: 'Senior Mentor',
    organisation: 'Kopano Residence, UCT',
    period: '2026 – Present',
    description:
      'Support residence mentors and coordinate Floor Representatives, strengthening communication and student support.',
  },
  {
    role: 'Mentor',
    organisation: 'Kopano Residence, UCT',
    period: '2025',
    description:
      'Mentored first-year students, helping them navigate academic, personal and university life.',
  },
  {
    role: 'Sports Representative',
    organisation: 'UCT Venda Society',
    period: '2026 – Present',
    description:
      'Help organise sporting activities and community events that bring students together through sport.',
  },
]

const projects = [
  {
    name: 'Encoder–Decoder LSTM with Attention',
    technology: 'PyTorch · Machine Learning',
    description:
      'Built a sequence-to-sequence LSTM architecture from scratch, including custom LSTM cells and dot-product attention. Trained on over 100,000 CMU Pronouncing Dictionary examples, achieving approximately 56% word-level accuracy.',
  },
  {
    name: 'Matchpoint – Sports Analytics Application',
    technology: 'Full-Stack · Software Engineering',
    description:
      'Contributed to a sports analytics application designed to help coaches understand player and match performance through statistics dashboards.',
  },
  {
    name: 'TCP/UDP Chat Application',
    technology: 'Python · Networking',
    description:
      'Built a networked chat application using Python sockets and concurrent execution, supporting reliable TCP text and file transfer alongside UDP media communication.',
  },
]

function Resume() {
  return (
    <section className="resume-section" id="resume">
      <div className="resume-container">
        <header className="resume-heading">
          <p className="section-eyebrow">03 / PROFESSIONAL PROFILE</p>
          <h2>Turning knowledge into practical solutions.</h2>
          <p>
            A closer look at my technical experience, academic background
            and the work I've contributed to.
          </p>
        </header>

        <div className="resume-profile">
          <div className="resume-profile-copy">
            <span className="resume-status">
              ASPIRING SOFTWARE ENGINEER
            </span>

            <h3>Vhugala Nemukula</h3>

            <p>
              Computer Science and Computer Engineering student at the
              University of Cape Town, interested in software engineering,
              problem-solving and building practical solutions.
            </p>

            <div className="resume-actions">
              <a
                className="resume-button resume-button-primary"
                href="/resume.pdf"
                download="Vhugala_Nemukula_CV.pdf"
              >
                <Download size={17} aria-hidden="true" />
                Download CV
              </a>

              <a
                className="resume-button resume-button-secondary"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Eye size={17} aria-hidden="true" />
                Preview CV
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="resume-profile-visual" aria-hidden="true">
            <div className="resume-visual-orbit orbit-one" />
            <div className="resume-visual-orbit orbit-two" />
            <div className="resume-visual-core">
              <Code2 size={54} />
            </div>
            <span className="resume-visual-label">ENGINEERING / SOFTWARE</span>
          </div>
        </div>

        <div className="resume-section-block">
          <div className="resume-block-heading">
            <BriefcaseBusiness size={21} />
            <h3>Experience & Leadership</h3>
          </div>

          <div className="resume-experience-grid">
            {experiences.map((experience) => (
              <article className="resume-card" key={experience.role + experience.period}>
                <span className="resume-card-period">{experience.period}</span>
                <h4>{experience.role}</h4>
                <p className="resume-card-organisation">
                  {experience.organisation}
                </p>
                <p className="resume-card-description">
                  {experience.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="resume-section-block">
          <div className="resume-block-heading">
            <GraduationCap size={21} />
            <h3>Education</h3>
          </div>

          <article className="resume-education-card">
            <div>
              <span className="resume-card-period">2024 – Present</span>
              <h4>University of Cape Town</h4>
              <p>BSc Computer Science and Computer Engineering</p>
              <span className="resume-education-average">
                Current average: 68%
              </span>
            </div>
            <GraduationCap size={38} aria-hidden="true" />
          </article>

          <article className="resume-education-card">
            <div>
              <span className="resume-card-period">2019 – 2023</span>
              <h4>Thohoyandou Secondary School</h4>
              <p>National Senior Certificate</p>
              <span className="resume-education-average">
                Final average: 92%
              </span>
            </div>
            <GraduationCap size={38} aria-hidden="true" />
          </article>
        </div>

        <div className="resume-section-block">
          <div className="resume-block-heading">
            <BrainCircuit size={21} />
            <h3>Technical Skills</h3>
          </div>

          <div className="resume-skills-grid">
            {skills.map((skill) => (
              <article className="resume-skill-card" key={skill.category}>
                <h4>{skill.category}</h4>
                <div className="resume-skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="resume-section-block">
          <div className="resume-block-heading">
            <Cpu size={21} />
            <h3>Selected Projects</h3>
          </div>

          <div className="resume-projects-grid">
            {projects.map((project) => (
              <article className="resume-project-card" key={project.name}>
                <span>{project.technology}</span>
                <h4>{project.name}</h4>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </div>

        <footer className="resume-footer">
          <div>
            <Users size={22} />
            <h3>Interested in working together?</h3>
            <p>Let's connect and explore what we can build.</p>
          </div>

          <a href="#contact" className="resume-contact-link">
            Get in touch
            <ExternalLink size={15} />
          </a>
        </footer>
      </div>
    </section>
  )
}

export default Resume
