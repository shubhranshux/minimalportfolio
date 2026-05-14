import { useEffect, useRef } from 'react'

export default function ParticleBackground() {
  const containerRef = useRef(null)

  useEffect(() => {
    // Ring Particles, using a CSS Houdini PaintWorklet
    if ('paintWorklet' in CSS) {
      try {
        // Register the PaintWorklet
        CSS.paintWorklet.addModule(
          'https://unpkg.com/css-houdini-ringparticles/dist/ringparticles.js'
        )
      } catch (e) {
        console.warn('Failed to load paint worklet', e)
      }

      // The ring should follow the mouse on hover
      let isInteractive = false
      const $welcome = containerRef.current
      if (!$welcome) return

      const onPointerMove = (e) => {
        if (!isInteractive) {
          $welcome.classList.add('interactive')
          isInteractive = true
        }
        $welcome.style.setProperty('--ring-x', (e.clientX / window.innerWidth) * 100)
        $welcome.style.setProperty('--ring-y', (e.clientY / window.innerHeight) * 100)
        $welcome.style.setProperty('--ring-interactive', 1)
      }

      const onPointerLeave = () => {
        $welcome.classList.remove('interactive')
        isInteractive = false
        $welcome.style.setProperty('--ring-x', 50)
        $welcome.style.setProperty('--ring-y', 50)
        $welcome.style.setProperty('--ring-interactive', 0)
      }

      window.addEventListener('pointermove', onPointerMove)
      $welcome.addEventListener('pointerleave', onPointerLeave)

      return () => {
        window.removeEventListener('pointermove', onPointerMove)
        $welcome.removeEventListener('pointerleave', onPointerLeave)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      id="welcome-particles"
      className="absolute inset-0 z-0 overflow-hidden"
      style={{ pointerEvents: 'auto' }}
    />
  )
}
