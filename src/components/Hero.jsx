import { useEffect, useState } from 'react'
import './Hero.css'

const LINES = [
  { prompt: '$', text: 'whoami', type: 'command' },
  { prompt: '>', text: 'Youssef Ait Jilali — Ingénieur en formation', type: 'output' },
  { prompt: '$', text: 'cat focus.txt', type: 'command' },
  { prompt: '>', text: 'Data Science · Machine Learning · Développement Web', type: 'output' },
  { prompt: '$', text: 'echo $LOCATION', type: 'command' },
  { prompt: '>', text: 'Aourir, Agadir — Maroc', type: 'output' },
]

function useTypedLines(lines) {
  const [visibleLines, setVisibleLines] = useState([])
  const [currentText, setCurrentText] = useState('')

  useEffect(() => {
    let lineIndex = 0
    let charIndex = 0
    let cancelled = false

    function typeNext() {
      if (cancelled || lineIndex >= lines.length) return
      const line = lines[lineIndex]

      if (charIndex <= line.text.length) {
        setCurrentText(line.text.slice(0, charIndex))
        charIndex++
        setTimeout(typeNext, line.type === 'command' ? 38 : 16)
      } else {
        setVisibleLines((prev) => [...prev, line])
        setCurrentText('')
        lineIndex++
        charIndex = 0
        setTimeout(typeNext, line.type === 'command' ? 380 : 220)
      }
    }

    const start = setTimeout(typeNext, 500)
    return () => {
      cancelled = true
      clearTimeout(start)
    }
  }, [lines])

  return { visibleLines, currentText }
}

export default function Hero() {
  const { visibleLines, currentText } = useTypedLines(LINES)
  const isTypingCommand =
    visibleLines.length < LINES.length && LINES[visibleLines.length]?.type === 'command'

  return (
    <header className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <p className="eyebrow">PORTFOLIO — 2026</p>
        <h1 className="hero-title">
          Construire avec les <span className="hero-title-accent">données</span>,
          <br />
          déployer sur le <span className="hero-title-accent">web</span>.
        </h1>
        <p className="hero-sub">
          Étudiant ingénieur en Management et Gouvernance des Systèmes d'Information à l'ENSIASD
          Taroudant. Je conçois des modèles de machine learning et des applications web, du
          prototype à la mise en production.
        </p>

        <div className="terminal" role="img" aria-label="Terminal interactif présentant le profil de Youssef Ait Jilali">
          <div className="terminal-bar">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
            <span className="terminal-title">youssef@portfolio:~</span>
          </div>
          <div className="terminal-body">
            {visibleLines.map((line, i) => (
              <div key={i} className={`terminal-line ${line.type}`}>
                <span className="terminal-prompt">{line.prompt}</span>
                <span>{line.text}</span>
              </div>
            ))}
            {visibleLines.length < LINES.length && (
              <div className={`terminal-line ${LINES[visibleLines.length].type}`}>
                <span className="terminal-prompt">{LINES[visibleLines.length].prompt}</span>
                <span>{currentText}</span>
                {isTypingCommand && <span className="cursor" />}
              </div>
            )}
            {visibleLines.length === LINES.length && (
              <div className="terminal-line command">
                <span className="terminal-prompt">$</span>
                <span className="cursor" />
              </div>
            )}
          </div>
        </div>

        <div className="hero-actions">
          <a href="#experience" className="btn btn-primary">
            Voir mon parcours
          </a>
          <a href="mailto:youssefjilali2005@gmail.com" className="btn btn-ghost">
            Me contacter
          </a>
        </div>
      </div>
    </header>
  )
}
