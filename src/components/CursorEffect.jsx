import { useEffect, useRef, useState } from 'react'

export default function CursorEffect() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: -100, y: -100 })
  const target = useRef({ x: -100, y: -100 })
  const ring = useRef({ x: -100, y: -100 })
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!finePointer || reducedMotion) return undefined

    setEnabled(true)
    document.body.classList.add('has-custom-cursor')

    const onMove = (event) => {
      target.current = { x: event.clientX, y: event.clientY }
      setVisible(true)
      document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`)
    }

    const onOver = (event) => {
      setHovering(!!event.target.closest('a, button'))
    }

    const onLeave = () => setVisible(false)

    let frame = 0
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.2
      pos.current.y += (target.current.y - pos.current.y) * 0.2
      ring.current.x += (target.current.x - ring.current.x) * 0.11
      ring.current.y += (target.current.y - ring.current.y) * 0.11

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`
      }

      frame = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseleave', onLeave)
    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      document.body.classList.remove('has-custom-cursor')
      document.documentElement.style.removeProperty('--mouse-x')
      document.documentElement.style.removeProperty('--mouse-y')
    }
  }, [])

  if (!enabled) return null

  return (
    <div className={`cursor-effect ${visible ? 'is-visible' : ''}`} aria-hidden="true">
      <span ref={ringRef} className={`cursor-ring ${hovering ? 'is-hover' : ''}`} />
      <span ref={dotRef} className={`cursor-dot ${hovering ? 'is-hover' : ''}`} />
    </div>
  )
}
