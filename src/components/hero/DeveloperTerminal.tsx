
import './DeveloperTerminal.css'

const terminalLines = [
  { command: 'whoami', output: 'Nemukula Vhugala' },
  { command: 'education', output: 'BSc Computer Science & Computer Engineering' },
  { command: 'university', output: 'University of Cape Town' },
  { command: 'interests', output: 'Software Engineering · Systems · Machine Learning' },
]

export default function DeveloperTerminal() {
  return (
    <div className="developer-terminal" aria-label="Developer profile terminal">
      <div className="terminal-header">
        <div className="terminal-controls" aria-hidden="true">
          <span className="terminal-dot red" />
          <span className="terminal-dot yellow" />
          <span className="terminal-dot green" />
        </div>

        <span className="terminal-title">vhugala@portfolio: ~</span>
        <span className="terminal-status">ONLINE</span>
      </div>

      <div className="terminal-body">
        <p className="terminal-welcome">
          Welcome to my developer profile.
        </p>

        {terminalLines.map((line) => (
          <div className="terminal-entry" key={line.command}>
            <p className="terminal-command">
              <span className="terminal-prompt">$</span> {line.command}
            </p>
            <p className="terminal-output">{line.output}</p>
          </div>
        ))}

        <p className="terminal-prompt terminal-cursor">
          $ <span aria-hidden="true">▋</span>
          <span className="sr-only">Terminal ready</span>
        </p>
      </div>

      <div className="terminal-footer">
        <span>UTF-8</span>
        <span>PROFILE.SYS</span>
        <span>100%</span>
      </div>
    </div>
  )
}
