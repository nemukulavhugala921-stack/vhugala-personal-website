
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Cpu,
  Network,
  Workflow,
} from 'lucide-react'
import './Projects.css'

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="projects-heading">
          <p className="section-label">03 / SELECTED WORK</p>
          <h2>Engineering ideas into reality.</h2>
          <p className="projects-intro">
            A look at the engineering problems I've explored,
            the systems I've built, and the technologies
            I've worked with.
          </p>
        </div>

        <article className="featured-project">
          <div className="project-topline">
            <span className="project-number">01 — FEATURED PROJECT</span>
            <span className="project-type">GROUP PROJECT</span>
          </div>

          <div className="project-main">
            <div className="project-copy">
              <p className="project-category">
                EMBEDDED SYSTEMS / SOFTWARE ENGINEERING
              </p>

              <h3>Serial Game Server</h3>

              <p className="project-description">
                An embedded Tic-Tac-Toe game server built around
                an STM32 microcontroller, communicating with a
                Python graphical client through serial communication.
              </p>

              <div className="project-tags" aria-label="Technologies used">
                <span>C</span>
                <span>Python</span>
                <span>STM32</span>
                <span>HAL</span>
                <span>Serial Communication</span>
              </div>

              <a
                className="project-github-link"
                href="https://github.com/nemukulavhugala921-stack/EEE3095S_SerialGameServer"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Serial Game Server source code on GitHub (opens in a new tab)"
              >
                <Code2 size={17} aria-hidden="true" />
                Explore repository
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="project-visual" aria-label="Project technology overview">
              <div className="visual-orbit orbit-outer" />
              <div className="visual-orbit orbit-inner" />

              <div className="visual-core">
                <Cpu size={42} strokeWidth={1.2} aria-hidden="true" />
                <span>STM32</span>
              </div>

              <div className="visual-node node-firmware">
                <Code2 size={18} aria-hidden="true" />
                <span>Firmware</span>
              </div>

              <div className="visual-node node-communication">
                <Network size={18} aria-hidden="true" />
                <span>Serial</span>
              </div>

              <div className="visual-node node-logic">
                <Workflow size={18} aria-hidden="true" />
                <span>Game logic</span>
              </div>

              <span className="visual-caption">
                EMBEDDED SYSTEM ARCHITECTURE
              </span>
            </div>
          </div>

          <div className="project-contribution">
            <div>
              <span className="contribution-label">MY ROLE</span>
              <h4>Embedded Firmware & Backend Developer</h4>
              <p>
                I worked on the server-side implementation,
                while my teammate, Umusindisi Munyai, worked
                on the frontend and graphical user interface.
              </p>
            </div>

            <div className="contribution-divider" />

            <div>
              <span className="contribution-label">MY CONTRIBUTIONS</span>
              <ul>
                <li>Game logic and state machine</li>
                <li>STM32 firmware development</li>
                <li>Serial communication protocol</li>
                <li>Backend/server-side functionality</li>
              </ul>
            </div>
          </div>

          <details className="project-details">
            <summary>
              <span>Explore the technical case study</span>
              <ChevronDown size={18} aria-hidden="true" />
            </summary>

            <div className="case-study-content">
              <div>
                <span className="case-study-label">THE CHALLENGE</span>
                <p>
                  Build an embedded game server capable of
                  managing game behaviour and communicating
                  with a separate graphical client.
                </p>
              </div>

              <div>
                <span className="case-study-label">MY ENGINEERING WORK</span>
                <p>
                  I implemented the game logic, state machine,
                  firmware and serial communication on the
                  server side. My work focused on making the
                  embedded system manage the game and exchange
                  information with the client.
                </p>
              </div>

              <div>
                <span className="case-study-label">COLLABORATION</span>
                <p>
                  This was a group project completed with
                  Umusindisi Munyai. I focused on the embedded
                  firmware and backend, while my teammate
                  handled the frontend and GUI.
                </p>
              </div>
            </div>
          </details>

          <div className="project-footer">
            <span>EEE3095S</span>
            <span>UNIVERSITY OF CAPE TOWN</span>
            <span>EMBEDDED SYSTEMS</span>
          </div>
        </article>

        <p className="projects-note">
          More projects and experiments will be added as I continue building.
        </p>
      </div>
    </section>
  )
}

export default Projects
