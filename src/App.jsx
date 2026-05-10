import { useState, useEffect, useRef } from 'react'
import { nodes, endings, pickEnding, STARTING_CREW, ENCOUNTER_ORDER } from './data/encounters.js'
import OceanBackground from './components/OceanBackground.jsx'
import { audioManager } from './audio/AudioManager.js'

function useTypewriter(text, speed = 22) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDone(false)
    if (!text) return
    let i = 0
    const timer = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) { setDone(true); clearInterval(timer) }
    }, speed)
    return () => clearInterval(timer)
  }, [text])

  return { displayed, done }
}

function crewColor(crew) {
  const r = crew / STARTING_CREW
  if (r > 0.5) return '#50fa7b'
  if (r > 0.2) return '#f1fa8c'
  return '#ff5555'
}

function spawnParticleSet(x, y, positive) {
  return Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * Math.PI * 2
    const dist = 30 + Math.random() * 40
    return {
      id: Date.now() + i + Math.random(),
      x: x + Math.cos(angle) * dist,
      y: y + Math.sin(angle) * dist,
      positive,
      scale: 0.6 + Math.random() * 0.8,
    }
  })
}

export default function App() {
  const [screen, setScreen] = useState('title')
  const [crew, setCrew] = useState(STARTING_CREW)
  const [nodeId, setNodeId] = useState(ENCOUNTER_ORDER[0])
  const [fading, setFading] = useState(false)
  const [crewDelta, setCrewDelta] = useState(null)
  const [particles, setParticles] = useState([])
  const [muted, setMuted] = useState(false)
  const [audioReady, setAudioReady] = useState(false)
  const [shaking, setShaking] = useState(false)
  const [choicesVisible, setChoicesVisible] = useState(false)

  function initAudio() {
    if (!audioReady) { audioManager.init(); setAudioReady(true) }
  }

  function transition(fn) {
    setFading(true)
    setChoicesVisible(false)
    setTimeout(() => { fn(); setFading(false) }, 380)
    setTimeout(() => setChoicesVisible(true), 900)
  }

  function start() {
    initAudio()
    setCrew(STARTING_CREW)
    setNodeId(ENCOUNTER_ORDER[0])
    setCrewDelta(null)
    setParticles([])
    transition(() => setScreen('story'))
  }

  function choose(choice, e) {
    initAudio()
    const rect = e.currentTarget.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const newParticles = spawnParticleSet(cx, cy, choice.crewDelta >= 0)
    setParticles(prev => [...prev, ...newParticles])
    setTimeout(() => setParticles(prev => prev.filter(p => !newParticles.find(n => n.id === p.id))), 1100)

    const newCrew = Math.max(0, crew + choice.crewDelta)
    setCrew(newCrew)
    setCrewDelta(choice.crewDelta)
    setTimeout(() => setCrewDelta(null), 2200)

    if (choice.crewDelta <= -100) {
      audioManager.playDanger()
      setShaking(true)
      setTimeout(() => setShaking(false), 700)
    } else if (choice.crewDelta < 0) {
      audioManager.playChoice()
    } else if (choice.crewDelta > 0) {
      audioManager.playPositive()
    } else {
      audioManager.playChoice()
    }

    if (choice.nextId === 'ending') {
      audioManager.playVictory()
      transition(() => setScreen('ending'))
    } else {
      transition(() => setNodeId(choice.nextId))
    }
  }

  function toggleMute() {
    const next = !muted
    setMuted(next)
    audioManager.setMuted(next)
  }

  const progressPct = screen === 'story'
    ? (ENCOUNTER_ORDER.indexOf(nodeId) / (ENCOUNTER_ORDER.length - 1)) * 100
    : screen === 'ending' ? 100 : 0

  if (screen === 'title') return (
    <>
      <OceanBackground />
      <div className="screen title-screen fade-in">
        <div className="title-3d-wrapper">
          <p className="title-eyebrow">Homer's Epic</p>
          <h1 className="title-main">The Odyssey</h1>
          <h2 className="title-sub">Hero's Journey</h2>
          <p className="tagline">Make choices. Shape your fate.</p>
        </div>
        <button className="choice choice-3d primary glow-btn" onClick={start}>
          Begin the Journey
        </button>
        <p className="credit">Created by Kreshnik Isaraj</p>
      </div>
    </>
  )

  if (screen === 'ending') {
    const e = endings[pickEnding(crew)]
    const key = pickEnding(crew)
    return (
      <>
        <OceanBackground />
        <div className="screen ending-screen fade-in">
          <div className={`ending-badge ending-${key}`}>{key === 'A' ? 'Victory' : key === 'B' ? 'Bittersweet' : 'Survivor'}</div>
          <h2 className="encounter-title flip-in">{e.title}</h2>
          <p className="narration">{e.text}</p>
          <div className="ending-stats">
            <div className="stat-card">
              <span className="stat-num" style={{ color: crewColor(crew) }}>{crew}</span>
              <span className="stat-label">Survived</span>
            </div>
            <div className="stat-card">
              <span className="stat-num" style={{ color: '#ff5555' }}>{STARTING_CREW - crew}</span>
              <span className="stat-label">Lost</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">{Math.round((crew / STARTING_CREW) * 100)}%</span>
              <span className="stat-label">Rate</span>
            </div>
          </div>
          <button className="choice choice-3d primary glow-btn" onClick={start}>Sail Again</button>
        </div>
      </>
    )
  }

  const node = nodes[nodeId]

  return (
    <>
      <OceanBackground />
      <div className={`screen story-screen ${fading ? 'fade-out' : 'fade-in'} ${shaking ? 'shake' : ''}`}>

        <header className="hud">
          <div className="hud-crew">
            <span className="hud-label">Crew</span>
            <span className="hud-crew-count" style={{ color: crewColor(crew) }}>{crew}</span>
            <span className="hud-slash">/ {STARTING_CREW}</span>
            {crewDelta !== null && (
              <span className={`crew-delta ${crewDelta >= 0 ? 'delta-pos' : 'delta-neg'}`}>
                {crewDelta > 0 ? `+${crewDelta}` : crewDelta}
              </span>
            )}
          </div>
          <div className="hud-right">
            <span className="act-badge">{node.act}</span>
            <button className="mute-btn" onClick={toggleMute} title={muted ? 'Unmute' : 'Mute'}>
              {muted ? '🔇' : '🔊'}
            </button>
          </div>
        </header>

        <div className="crew-bar-track">
          <div className="crew-bar-fill" style={{
            width: `${(crew / STARTING_CREW) * 100}%`,
            background: crewColor(crew),
          }} />
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <main className="story-body">
          <div className="encounter-header">
            <h2 className="encounter-title flip-in" key={nodeId}>{node.title}</h2>
            <span className="theme-chip">{node.theme}</span>
          </div>

          <NarrationText key={nodeId} text={node.text} />

          <div className={`choices ${choicesVisible ? 'choices-visible' : ''}`}>
            {node.choices.map((c, i) => (
              <button
                key={i}
                className="choice choice-3d"
                style={{ '--delay': `${i * 0.12}s` }}
                onClick={e => choose(c, e)}
              >
                <span className="choice-icon">›</span>
                <span className="choice-text">{c.label}</span>
              </button>
            ))}
          </div>
        </main>
      </div>

      {particles.map(p => (
        <div
          key={p.id}
          className={`particle ${p.positive ? 'p-gold' : 'p-red'}`}
          style={{ left: p.x, top: p.y, transform: `scale(${p.scale})` }}
        />
      ))}
    </>
  )
}

function NarrationText({ text }) {
  const { displayed, done } = useTypewriter(text, 22)
  return (
    <p className="narration">
      {displayed}
      {!done && <span className="tw-cursor">▌</span>}
    </p>
  )
}
