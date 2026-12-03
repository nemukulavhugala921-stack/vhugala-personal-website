
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Cpu,
  Network,
  Workflow,
  BrainCircuit,
  ChartNoAxesCombined,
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

        {/* FEATURED PROJECT */}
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

            <div
              className="project-visual architecture-diagram"
              role="img"
              aria-label="System architecture showing the Python GUI and serial driver communicating with the authoritative STM32 game server, which contains the game logic, protocol and hardware drivers."
            >
              <div className="architecture-client">
                <span className="architecture-label">PC CLIENT</span>
                <h4>Python Application</h4>

                <div className="architecture-module">
                  <Code2 size={17} aria-hidden="true" />
                  <div>
                    <strong>Tkinter GUI</strong>
                    <span>Input & board rendering</span>
                  </div>
                </div>

                <div className="architecture-module">
                  <Network size={17} aria-hidden="true" />
                  <div>
                    <strong>Serial Driver</strong>
                    <span>PySerial & frame handling</span>
                  </div>
                </div>
              </div>

              <div className="architecture-connection">
                <span>USART1 · 115200 BAUD</span>
                <div className="connection-arrows">
                  <span>←</span>
                  <span>→</span>
                </div>
                <span>VIRTUAL COM PORT</span>
              </div>

              <div className="architecture-server">
                <div className="architecture-server-heading">
                  <Cpu size={25} aria-hidden="true" />
                  <div>
                    <span className="architecture-label">AUTHORITATIVE SERVER</span>
                    <h4>STM32F051</h4>
                  </div>
                </div>

                <div className="architecture-module">
                  <Workflow size={17} aria-hidden="true" />
                  <div>
                    <strong>Game Logic · game.c</strong>
                    <span>FSM, rules & board state</span>
                  </div>
                </div>

                <div className="architecture-module">
                  <Network size={17} aria-hidden="true" />
                  <div>
                    <strong>Protocol · protocol.c</strong>
                    <span>UART receiver & ring buffer</span>
                  </div>
                </div>

                <div className="architecture-module">
                  <Cpu size={17} aria-hidden="true" />
                  <div>
                    <strong>Hardware · hardware.c</strong>
                    <span>GPIO, LEDs & button</span>
                  </div>
                </div>
              </div>

              <span className="architecture-caption">
                THREE-LAYER CLIENT–SERVER ARCHITECTURE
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

        {/* ADDITIONAL PROJECTS */}
        <div className="project-collection-heading">
          <p className="section-label">MORE ENGINEERING WORK</p>
          <h3>Different problems. Different tools.</h3>
        </div>

        <div className="project-collection">
          {/* MATCHPOINT */}
          <article className="project-card project-card-matchpoint">
            <div className="project-card-topline">
              <span className="project-card-icon">
                <ChartNoAxesCombined size={22} aria-hidden="true" />
              </span>
              <span className="project-card-kind">CAPSTONE PROJECT</span>
            </div>

            <p className="project-category">
              FULL-STACK DEVELOPMENT / SPORTS ANALYTICS
            </p>

            <h3>MatchPoint — Tennis Player Statistics Tracker</h3>

            <p className="project-card-summary">
              A tennis player statistics tracker designed to help coaches
              understand match performance through structured statistics,
              visual analytics and match-level insights.
            </p>

            <div className="project-tags" aria-label="Technologies used">
              <span>React</span>
              <span>TypeScript</span>
              <span>FastAPI</span>
              <span>Supabase</span>
              <span>Data Visualisation</span>
            </div>

            <div className="project-card-details">
              <span className="contribution-label">MY CONTRIBUTIONS</span>

              <ul>
                <li>
                  Led development of the player analytics dashboard
                </li>
                <li>
                  Designed and implemented the core tennis statistics engine
                </li>
                <li>
                  Built match history and player performance tracking
                </li>
                <li>
                  Implemented PDF player performance report generation
                </li>
                <li>
                  Contributed to the initial database architecture and data model
                </li>
              </ul>
            </div>
          </article>

          {/* TCP / UDP CHAT APPLICATION */}
          <article className="project-card project-card-network">
            <div className="project-card-topline">
              <span className="project-card-icon">
                <Network size={22} aria-hidden="true" />
              </span>
              <span className="project-card-kind">NETWORKING</span>
            </div>

            <p className="project-category">
              COMPUTER NETWORKS / CLIENT–SERVER
            </p>

            <h3>TCP/UDP Chat Application</h3>

            <p className="project-card-summary">
              A multi-client chat application built with Python sockets
              and a hybrid client-server and peer-to-peer architecture,
              combining reliable TCP communication with UDP media transfers.
            </p>

            <div className="project-tags" aria-label="Technologies used">
              <span>Python</span>
              <span>TCP</span>
              <span>UDP</span>
              <span>Sockets</span>
              <span>Concurrency</span>
              <span>Wireshark</span>
            </div>

            <div className="project-card-details">
              <span className="contribution-label">PROJECT ENGINEERING</span>
              <ul>
                <li>
                  Implemented TCP-based messaging and peer-to-peer document transfers
                </li>
                <li>
                  Developed UDP media transfer using packet chunking and reconstruction
                </li>
                <li>
                  Applied multithreading for concurrent client communication
                </li>
                <li>
                  Contributed to the JSON-based application-layer protocol
                </li>
                <li>
                  Used Wireshark to analyse network traffic
                </li>
              </ul>
            </div>
          </article>

          {/* LSTM ENCODER-DECODER */}
          <article className="project-card project-card-ml">
            <div className="project-card-topline">
              <span className="project-card-icon">
                <BrainCircuit size={22} aria-hidden="true" />
              </span>
              <span className="project-card-kind">MACHINE LEARNING</span>
            </div>

            <p className="project-category">
              DEEP LEARNING / SEQUENCE MODELLING
            </p>

            <h3>LSTM Encoder–Decoder with Attention</h3>

            <p className="project-card-summary">
              A grapheme-to-phoneme sequence-to-sequence model implemented
              from scratch in PyTorch, using custom LSTM components and
              dot-product attention.
            </p>

            <div className="project-tags" aria-label="Technologies used">
              <span>Python</span>
              <span>PyTorch</span>
              <span>LSTM</span>
              <span>Attention</span>
              <span>CMU Dictionary</span>
            </div>

            <div className="project-card-details">
            <span className="contribution-label">
              IMPLEMENTATION & RESULTS
            </span>

            <ul>
              <li>
                Implemented custom LSTM cells, encoder and decoder from scratch
              </li>
              <li>
                Developed and compared three encoder–decoder architectures
              </li>
              <li>
                Implemented dot-product attention for dynamic context generation
              </li>
              <li>
                Achieved 58.14% test word accuracy with the attention model
              </li>
              <li>
                Achieved a test Phoneme Error Rate of 0.1230
              </li>
            </ul>

            <a
              className="project-github-link"
              href="https://github.com/nemukulavhugala921-stack/g2p-lstm-attention"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View LSTM Encoder-Decoder project on GitHub"
            >
              <Code2 size={16} aria-hidden="true" />
              View on GitHub
            </a>
          </div>
          </article>
        </div>

        <p className="projects-note">
          Selected academic and capstone work, alongside independent
          engineering contributions. More projects and experiments
          will be added as I continue building.
        </p>
      </div>
    </section>
  )
}

export default Projects
