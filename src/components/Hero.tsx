import { lazy, Suspense, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { enquiryForm, specialties } from '../content'
import { useMotion } from '../motion'
import { RouteLink } from '../router'
import { sceneModes, useStudio } from '../studio'
import { ExternalLink } from './ExternalLink'
import { Icon } from './Icons'

const Globe = lazy(() => import('./Globe').then((module) => ({ default: module.Globe })))

function Clock() {
  const [label, setLabel] = useState('Jacksonville')
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      hour: 'numeric',
      minute: '2-digit',
    })
    const tick = () => setLabel(format.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])
  return <span className="clock">{label} ET · Jacksonville</span>
}

export function Hero() {
  const { paused, toggle } = useMotion()
  const studio = useStudio()
  const [face, setFace] = useState<'avatar' | 'photo'>('avatar')
  const [dragging, setDragging] = useState(false)
  const sceneRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const scroll = useRef(0)
  const orbit = useRef({ x: 0, y: 0 })
  const pulse = useRef(0)
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null)

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return
    const onScroll = () => {
      const rect = scene.getBoundingClientRect()
      const hero = scene.closest('.hero')
      const box = hero instanceof HTMLElement ? hero.getBoundingClientRect() : rect
      const progress = Math.min(1, Math.max(0, -box.top / Math.max(box.height, 1)))
      scroll.current = progress
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!paused) return
    pointer.current = { x: 0, y: 0 }
    stageRef.current?.style.setProperty('--portrait-rx', '0deg')
    stageRef.current?.style.setProperty('--portrait-ry', '0deg')
  }, [paused])

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (paused || event.pointerType === 'touch') return
    const target = event.target as HTMLElement
    if (target.closest('button, a, input, label')) return
    drag.current = { x: event.clientX, y: event.clientY, moved: false }
    setDragging(true)
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (drag.current && !paused) {
      const dx = event.clientX - drag.current.x
      const dy = event.clientY - drag.current.y
      if (Math.hypot(dx, dy) > 5) drag.current.moved = true
      orbit.current.y += dx * 0.008
      orbit.current.x += dy * 0.006
      drag.current.x = event.clientX
      drag.current.y = event.clientY
      return
    }
    if (paused || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    pointer.current = { x: x * 2, y: y * 2 }
    stageRef.current?.style.setProperty('--portrait-rx', `${(-y * 10).toFixed(2)}deg`)
    stageRef.current?.style.setProperty('--portrait-ry', `${(x * 14).toFixed(2)}deg`)
  }

  function endDrag() {
    if (drag.current && !drag.current.moved && !paused) pulse.current = 1
    drag.current = null
    setDragging(false)
  }

  function onPointerLeave() {
    if (!drag.current) {
      pointer.current = { x: 0, y: 0 }
      stageRef.current?.style.setProperty('--portrait-rx', '0deg')
      stageRef.current?.style.setProperty('--portrait-ry', '0deg')
    }
    endDrag()
  }

  return (
    <section className="hero" id="home">
      <div className="hero-top">
        <span className="eyebrow">SAI RITHWIK NOOGURI</span>
        <span className="availability">
          <span className="status-pill">
            <i /> Open to opportunities
          </span>
          <Clock />
        </span>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="role">AI ENGINEER & DATA SCIENTIST</p>
          <h1>
            Intelligence,
            <br />
            made <em>useful.</em>
          </h1>
          <p className="intro">
            I turn complex data into clear decisions.
            <br />
            And ambitious ideas into things that work.
          </p>
          <div className="hero-actions">
            <ExternalLink className="button lime magnetic tight" href={enquiryForm}>
              <Icon name="form" />
              Enquiry now
            </ExternalLink>
            <button type="button" className="text-link" onClick={() => studio.setResume(true)}>
              Resume
            </button>
            <RouteLink to="projects" className="text-link icon-label">
              Explore projects
              <Icon name="arrow-up-right" />
            </RouteLink>
          </div>
        </div>
        <div
          className="scene"
          ref={sceneRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={onPointerLeave}
        >
          <p className="sr-only">
            Interactive portrait of Sai surrounded by a rotating data network. Pause motion if you prefer a still scene.
          </p>
          <Suspense fallback={null}>
            <Globe
              paused={paused}
              pointer={pointer}
              scroll={scroll}
              orbit={orbit}
              pulse={pulse}
              sceneMode={studio.mode}
              speed={studio.speed}
              density={studio.density}
              dragging={dragging}
            />
          </Suspense>
          <div className="scene-hud scene-hud-top">
            <span className="scene-tagline">A LITTLE CURIOSITY. A LOT OF POSSIBILITY.</span>
            <span className="portrait-badge portrait-badge-bar">{face === 'avatar' ? '3D AVATAR' : 'PORTRAIT'}</span>
            <button
              id="motion"
              type="button"
              className="motion-toggle"
              aria-pressed={paused}
              onClick={toggle}
            >
              {paused ? 'Play motion' : 'Pause motion'}
            </button>
          </div>
          <div className="portrait-stage" ref={stageRef}>
            <div className="portrait-halo" />
            <div className="portrait-column">
              <div className={`portrait-card ${face === 'photo' ? 'is-photo' : 'is-avatar'}`}>
                {face === 'avatar' ? (
                  <picture>
                    <source srcSet="/sai-3d-avatar.webp" type="image/webp" />
                    <img
                      className="hero-portrait"
                      src="/sai-3d-avatar.png"
                      alt="3D portrait of Sai Rithwik Nooguri"
                      width={1000}
                      height={974}
                      fetchPriority="high"
                    />
                  </picture>
                ) : (
                  <img
                    className="hero-portrait is-photo"
                    src="/sai-portrait.jpg"
                    alt="Sai Rithwik Nooguri in a navy blazer"
                    width={800}
                    height={800}
                  />
                )}
                <span className="portrait-badge portrait-badge-card">{face === 'avatar' ? '3D AVATAR' : 'PORTRAIT'}</span>
              </div>
              <p className="portrait-name">
                SAI RITHWIK <span>AI & Data Science Engineer</span>
              </p>
              <div className="face-toggle" role="group" aria-label="Hero portrait">
                <button type="button" aria-pressed={face === 'avatar'} onClick={() => setFace('avatar')}>
                  3D avatar
                </button>
                <button type="button" aria-pressed={face === 'photo'} onClick={() => setFace('photo')}>
                  Photo
                </button>
              </div>
            </div>
            <div className="float-label label-ai">
              <span aria-hidden="true">
                <Icon name="sparkle" />
              </span>
              AI ENGINEER
            </div>
            <div className="float-label label-data">
              <span aria-hidden="true">
                <Icon name="arrow-up-right" />
              </span>
              DATA <Icon name="arrow-right" /> IMPACT
            </div>
          </div>
          <div className="mode-hud" onPointerDown={(event) => event.stopPropagation()}>
            <div className="mode-pills" role="group" aria-label="3D scene mode">
              {sceneModes.map((item) => (
                <button key={item.id} type="button" aria-pressed={studio.mode === item.id} onClick={() => studio.setMode(item.id)}>
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mode-sliders">
              <label>
                Speed
                <input
                  type="range"
                  min="0.4"
                  max="1.8"
                  step="0.1"
                  value={studio.speed}
                  disabled={paused}
                  aria-label="Particle speed"
                  onChange={(event) => studio.setSpeed(Number(event.target.value))}
                />
              </label>
              <label>
                Density
                <input
                  type="range"
                  min="0.55"
                  max="1.35"
                  step="0.1"
                  value={studio.density}
                  disabled={paused}
                  aria-label="Particle density"
                  onChange={(event) => studio.setDensity(Number(event.target.value))}
                />
              </label>
            </div>
          </div>
          <div className="scene-hud scene-hud-bottom">
            <span>
              <b>01 /</b> MEET THE BUILDER
            </span>
            <span className="signal-coordinate">MOVE YOUR CURSOR</span>
          </div>
        </div>
      </div>
      <div className="hero-footer">
        <span>UNITED STATES</span>
        <button
          type="button"
          className="icon-label scroll-discover"
          onClick={() => document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth' })}
        >
          SCROLL TO DISCOVER <Icon name="arrow-down" />
        </button>
      </div>
    </section>
  )
}

export function DisciplineStrip() {
  const row = specialties.map((item) => (
    <span className="marquee-item" key={item}>
      {item}
      <b aria-hidden="true">
        <Icon name="sparkle" />
      </b>
    </span>
  ))

  return (
    <div className="marquee" aria-label="Specialties">
      <div className="marquee-track">
        {row}
        {specialties.map((item) => (
          <span className="marquee-item is-clone" key={`${item}-clone`} aria-hidden="true">
            {item}
            <b aria-hidden="true">
              <Icon name="sparkle" />
            </b>
          </span>
        ))}
      </div>
    </div>
  )
}
