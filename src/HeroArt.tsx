import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { connectJourney, poseForDock } from './journey'
import './AvatarJourney.css'

type PoseName = ReturnType<typeof poseForDock>

function Avatar({ pose, eager = false }: { pose: PoseName; eager?: boolean }) {
  return <span className={'avatar-pose avatar-pose--' + pose}>
    {pose === 'guide' && <span className="avatar-cord" />}
    <img src={'/avatar/' + pose + '.webp'} alt="" draggable={false}
      decoding="async" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />
  </span>
}

export function JourneyDock({ name }: { name: string }) {
  return <div className="journey-dock" data-journey-dock={name} aria-hidden="true">
    <Avatar pose={poseForDock(name)} />
  </div>
}

export function HeroArt() {
  const stage = useRef<HTMLDivElement>(null)
  const rope = useRef<HTMLDivElement>(null)
  const [canAnimate, setCanAnimate] = useState(false)
  const [paused, setPaused] = useState(() => {
    try { return sessionStorage.getItem('portfolio-motion') === 'paused' }
    catch { return false }
  })

  function toggleMotion() {
    const next = !paused
    setPaused(next)
    try { sessionStorage.setItem('portfolio-motion', next ? 'paused' : 'active') }
    catch { /* The control also works without session storage. */ }
  }

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    function sync() { setCanAnimate(!preference.matches) }
    sync()
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const element = stage.current
    if (!element || !rope.current || !canAnimate || paused) return
    return connectJourney(element, rope.current)
  }, [canAnimate, paused])

  return <>
    <div className="hero-art" data-journey-dock="intro" aria-hidden="true">
      <Avatar pose="guide" eager />
    </div>
    {canAnimate && createPortal(<>
      {!paused && <div className="journey-overlay" aria-hidden="true">
        <div className="journey-rope" ref={rope} />
        <div className="journey-stage" ref={stage}>
        <div className="avatar-ensemble">
          <Avatar pose="guide" eager /><Avatar pose="build" /><Avatar pose="read" />
          <Avatar pose="mentor" /><Avatar pose="design" />
        </div>
        </div>
      </div>}
      <button className="motion-control" type="button" aria-label={paused ? 'Resume scroll animation' : 'Pause scroll animation'}
        onClick={toggleMotion}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
    </>, document.body)}
  </>
}
