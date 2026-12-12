import { lazy, Suspense, useEffect, useRef, useState, type PointerEvent } from 'react'
import { specialties } from '../content'
import { useMotion } from '../motion'

const Globe = lazy(() => import('./Globe').then((module) => ({ default: module.Globe })))

export function Hero() {
  const { paused, toggle } = useMotion()
  const [face, setFace] = useState<'avatar' | 'photo'>('avatar')
  const sceneRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const scroll = useRef(0)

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

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (paused || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    pointer.current = { x: x * 2, y: y * 2 }
    stageRef.current?.style.setProperty('--portrait-rx', `${(-y * 12).toFixed(2)}deg`)
    stageRef.current?.style.setProperty('--portrait-ry', `${(x * 16).toFixed(2)}deg`)
  }

  function onPointerLeave() {
    pointer.current = { x: 0, y: 0 }
    stageRef.current?.style.setProperty('--portrait-rx', '0deg')
    stageRef.current?.style.setProperty('--portrait-ry', '0deg')
  }

  return (
    <section className="hero" id="home">
      <div className="hero-top">
        <span className="eyebrow">SAI RITHWIK NOOGURI</span>
        <span className="availability">
          <i /> Open to opportunities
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
            <a className="button lime" href="#work">
              Explore my work <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link" href="#contact">
              Let&apos;s build together <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div
          className="scene"
          ref={sceneRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          <p className="sr-only">
            Interactive portrait of Sai surrounded by a rotating data network. Pause motion if you prefer a still scene.
          </p>
          <Suspense fallback={null}>
            <Globe paused={paused} pointer={pointer} scroll={scroll} />
          </Suspense>
          <div className="portrait-stage" ref={stageRef}>
            <div className="portrait-halo" />
            <div className={`portrait-card ${face === 'photo' ? 'is-photo' : 'is-avatar'}`}>
              {face === 'avatar' ? (
                <picture>
                  <source srcSet="/sai-3d-avatar.webp" type="image/webp" />
                  <img
                    className="hero-portrait"
                    src="/sai-3d-avatar.jpg"
                    alt="3D portrait of Sai Rithwik Nooguri"
                    width={1000}
                    height={1000}
                    fetchPriority="high"
                  />
                </picture>
              ) : (
                <img
                  className="hero-portrait"
                  src="/sai-portrait.jpg"
                  alt="Sai Rithwik Nooguri in a navy blazer"
                  width={800}
                  height={800}
                />
              )}
              <span className="portrait-badge">{face === 'avatar' ? '3D AVATAR' : 'PORTRAIT'}</span>
            </div>
            <div className="float-label label-ai">
              <span aria-hidden="true">✳</span> AI ENGINEER
            </div>
            <div className="float-label label-data">
              <span aria-hidden="true">↗</span> DATA → IMPACT
            </div>
            <p className="portrait-name">
              SAI RITHWIK <span>HUMAN BEHIND THE AI</span>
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
          <div className="scene-hud scene-hud-top">
            <span>A LITTLE CURIOSITY. A LOT OF POSSIBILITY.</span>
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
        <a href="#work">SCROLL TO DISCOVER ↓</a>
      </div>
    </section>
  )
}

export function DisciplineStrip() {
  const row = specialties.map((item) => (
    <span className="marquee-item" key={item}>
      {item}
      <b aria-hidden="true">✳</b>
    </span>
  ))

  return (
    <div className="marquee" aria-label="Specialties">
      <div className="marquee-track">
        {row}
        {specialties.map((item) => (
          <span className="marquee-item is-clone" key={`${item}-clone`} aria-hidden="true">
            {item}
            <b>✳</b>
          </span>
        ))}
      </div>
    </div>
  )
}
