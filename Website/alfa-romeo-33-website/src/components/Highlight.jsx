import { Component, Suspense, useEffect, useRef, useState } from 'react'

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.poster : this.props.children }
}

let webGL
function supportsWebGL() {
  if (webGL === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2')
    webGL = Boolean(gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
  }
  return webGL
}

const requested = new Set()
function preload(url, as) {
  if (requested.has(url)) return
  requested.add(url)
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = as
  link.href = url
  link.crossOrigin = 'anonymous'
  document.head.appendChild(link)
}

export default function Highlight({ scene, poster, label }) {
  const Scene = scene.Component
  const host = useRef(null)
  const [entered, setEntered] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  const [lost, setLost] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const element = host.current
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const motion = () => setReduced(media.matches)
    const visibility = () => setPageVisible(!document.hidden)
    const contextLost = () => setLost(true)
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting && supportsWebGL()) {
        preload(scene.model, 'fetch')
        setEntered(true)
      }
    })
    const nearby = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || document.hidden) return
      nearby.disconnect()
      if (!navigator.connection?.saveData && supportsWebGL()) {
        preload('./matcaps/070B0C_B2C7CE_728FA3_5B748B-256px.png', 'image')
        scene.load().catch(() => {})
      }
    }, { rootMargin: '0px 0px 120px' })
    nearby.observe(element)
    observer.observe(element)
    element.addEventListener('webglcontextlost', contextLost, true)
    document.addEventListener('visibilitychange', visibility)
    media.addEventListener('change', motion)
    return () => {
      nearby.disconnect()
      observer.disconnect()
      element.removeEventListener('webglcontextlost', contextLost, true)
      document.removeEventListener('visibilitychange', visibility)
      media.removeEventListener('change', motion)
    }
  }, [scene])

  const image = <img className="scene-poster" src={poster} alt={label} loading="lazy" />
  return (
    <div className="hl-card-canvas" ref={host}>
      <SceneBoundary poster={image}>
        <Suspense fallback={image}>
          {entered && !lost ? <Scene active={visible && pageVisible} reduced={reduced} /> : image}
        </Suspense>
      </SceneBoundary>
    </div>
  )
}
