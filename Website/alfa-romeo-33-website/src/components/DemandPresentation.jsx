import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PresentationControls } from '@react-three/drei'
import { Quaternion } from 'three'

// PresentationControls uses a spring driven by Fiber's global frame loop.
// Wake it on input, then follow its actual transform through the snap-back.
export default function DemandPresentation(props) {
  const root = useRef()
  const tail = useRef(0)
  const previous = useRef(new Quaternion())
  const invalidate = useThree(state => state.invalidate)
  const target = useThree(state => state.events.connected || state.gl.domElement)

  useEffect(() => {
    if (!props.enabled) return
    function wake(event) {
      if (event.type === 'pointermove' && !event.buttons) return
      tail.current = 3
      invalidate()
    }
    const events = ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'lostpointercapture']
    for (const event of events) target.addEventListener(event, wake)
    return () => {
      for (const event of events) target.removeEventListener(event, wake)
    }
  }, [target, invalidate, props.enabled])

  useFrame(() => {
    const rotation = root.current.children[0]?.quaternion
    if (!rotation || !tail.current) return
    tail.current = rotation.equals(previous.current) ? tail.current - 1 : 3
    previous.current.copy(rotation)
    if (tail.current) invalidate()
  })

  return <group ref={root}><PresentationControls {...props} /></group>
}
