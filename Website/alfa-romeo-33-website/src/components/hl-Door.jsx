import { Suspense, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import CarAnimModel from './carDoorAnim'
import HighlightCanvas from './HighlightCanvas'

export default function HLDoor({ active, reduced }) {
  const { cameras } = useGLTF('./carModel/Door_r3f_02.gltf')
  const [open, setOpen] = useState(true)
  const toggle = () => setOpen(value => !value)
  function onKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!event.repeat) toggle()
    }
  }
  return (
    <div className="door-control" role="button" tabIndex={0}
      aria-label="Butterfly doors" aria-pressed={open} onKeyDown={onKeyDown}>
      <HighlightCanvas active={active} camera={cameras[0]}>
        <Suspense fallback={null}>
          <CarAnimModel open={open} reduced={reduced} onToggle={toggle} />
        </Suspense>
      </HighlightCanvas>
    </div>
  )
}
