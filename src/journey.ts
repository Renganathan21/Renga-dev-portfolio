type Dock = { name: string; x: number; y: number; size: number; enterAt: number }
type Position = { x: number; y: number; size: number; tilt: number }
type Swing = { from: Position; start: number; duration: number; anchorX: number }

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n))
const smooth = (t: number) => t * t * (3 - 2 * t)

export function poseForDock(name: string) {
  if (name === 'writing') return 'read'
  if (name === 'engineering' || name === 'handover') return 'mentor'
  if (name === 'services' || name === 'contact') return 'design'
  if (name === 'work' || name === 'archive') return 'build'
  return 'guide'
}

export function connectJourney(stage: HTMLElement, rope: HTMLElement) {
  const page = document.getElementById('main')
  const markers = Array.from(document.querySelectorAll<HTMLElement>('[data-journey-dock]'))
  if (!page || markers.length < 2) return

  let docks: Dock[] = []
  let frame = 0
  let needsMeasure = true
  let viewportWidth = 0
  let viewportHeight = 0
  let base = 1
  let active = -1
  let lastScroll = window.scrollY
  let visiblePose: Position | undefined
  let swing: Swing | undefined

  function measure() {
    viewportWidth = document.documentElement.clientWidth
    viewportHeight = window.innerHeight
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - viewportHeight)
    const endGap = Math.min(32, maxScroll / markers.length)
    docks = markers.map((element, index) => {
      const rect = element.getBoundingClientRect()
      const y = rect.top + window.scrollY + rect.height / 2
      // A destination is ready once its reserved illustration area is comfortably in view.
      const enterAt = index === 0 ? 0 : clamp(y - viewportHeight * .73, endGap * index, maxScroll - endGap * (markers.length - index - 1))
      return { name: element.dataset.journeyDock!, x: rect.left + rect.width / 2, y, size: rect.width, enterAt }
    })
    base = docks[0].size || 1
    stage.style.setProperty('--journey-base', base + 'px')
  }

  function destination(scroll: number) {
    let index = active < 0 ? 0 : active
    while (index < docks.length - 1 && scroll >= docks[index + 1].enterAt) index++
    while (index > 0 && scroll < docks[index].enterAt - 34) index--
    return index
  }

  function draw(now: number) {
    frame = 0
    if (needsMeasure) {
      measure()
      needsMeasure = false
    }
    const scroll = window.scrollY
    const delta = scroll - lastScroll
    const next = destination(scroll)
    const dock = docks[next]
    const target = { x: dock.x, y: dock.y - scroll, size: dock.size, tilt: 0 }
    const narrow = viewportWidth < 761

    if (visiblePose && next !== active) {
      // Direct links, restored positions and large scrollbar jumps should land immediately.
      const jump = Math.abs(delta) > viewportHeight * .8 || Math.abs(next - active) > 1
      if (jump) swing = undefined
      else {
        let from = { ...visiblePose, y: visiblePose.y - delta }
        // Keep the departing column even when a long chapter has taken its dock offscreen.
        if (from.y + from.size / 2 < 0 || from.y - from.size / 2 > viewportHeight) {
          const travelSize = narrow ? 55 : 98
          from = {
            x: from.x,
            y: from.y < 0 ? -travelSize / 2 : viewportHeight + travelSize / 2,
            size: travelSize, tilt: 0,
          }
        }
        swing = { from, start: now, duration: narrow ? 850 : 1100, anchorX: (from.x + target.x) / 2 }
      }
    } else if (Math.abs(delta) > viewportHeight * .8) swing = undefined

    active = next
    lastScroll = scroll
    let pose = target
    let image = poseForDock(dock.name)
    if (swing) {
      const t = clamp((now - swing.start) / swing.duration, 0, 1)
      if (t === 1) swing = undefined
      else {
        const progress = smooth(t)
        const arc = Math.sin(Math.PI * progress)
        const dx = target.x - swing.from.x
        const size = mix(swing.from.size, target.size, progress)
        // The hanging figure banks into the swing and rights itself before landing.
        pose = {
          x: mix(swing.from.x, target.x, progress),
          y: mix(swing.from.y, target.y, progress) + arc * Math.min(narrow ? 70 : 140, Math.abs(dx) * .3),
          size: mix(size, Math.min(size, narrow ? 68 : 120), arc),
          tilt: mix(swing.from.tilt, 0, progress) + Math.sign(dx) * Math.sin(Math.PI * 2 * progress) * (narrow ? 12 : 17),
        }
        if (progress < .94) image = 'guide'
      }
    }

    stage.dataset.journeyPosition = swing ? 'in-transit' : dock.name
    stage.dataset.journeyTarget = dock.name
    stage.dataset.pose = image
    stage.style.transform = 'translate3d(' + pose.x + 'px,' + pose.y + 'px,0) translate(-50%,-50%) scale(' + pose.size / base + ')'
    stage.style.setProperty('--avatar-tilt', pose.tilt.toFixed(2) + 'deg')
    // The raised hand is 35.1% across and 17% down the square illustration.
    // Apply the same rotation and scale as the avatar, but keep the rope in
    // viewport coordinates so it reaches above the screen at every figure size.
    const angle = pose.tilt * Math.PI / 180
    const handX = pose.x + pose.size * (-.149 - .17 * Math.sin(angle))
    const handY = pose.y + pose.size * (-.5 + .17 * Math.cos(angle))
    const anchorX = swing?.anchorX ?? handX
    const anchorY = -24
    const horizontal = handX - anchorX
    const vertical = handY - anchorY
    rope.style.left = anchorX + 'px'
    rope.style.top = anchorY + 'px'
    rope.style.height = Math.hypot(horizontal, vertical) + 'px'
    rope.style.transform = 'rotate(' + (-Math.atan2(horizontal, vertical)) + 'rad)'
    rope.style.opacity = image === 'guide' && handY > anchorY ? '1' : '0'
    rope.dataset.handX = handX.toFixed(2)
    rope.dataset.handY = handY.toFixed(2)
    visiblePose = pose
    if (swing) schedule()
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  function invalidate() {
    needsMeasure = true
    schedule()
  }

  const resize = new ResizeObserver(invalidate)
  resize.observe(page)
  markers.forEach(marker => resize.observe(marker))
  window.addEventListener('resize', invalidate, { passive: true })
  window.addEventListener('scroll', schedule, { passive: true })
  draw(performance.now())
  document.body.dataset.journeyActive = 'true'
  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    window.removeEventListener('resize', invalidate)
    window.removeEventListener('scroll', schedule)
    delete document.body.dataset.journeyActive
  }
}
