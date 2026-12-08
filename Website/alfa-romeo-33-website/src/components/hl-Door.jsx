import { Suspense, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import CarAnimModel from './carDoorAnim'
import HighlightCanvas from './HighlightCanvas'

export default function HLDoor({ active, reduced }) {
  const { cameras } = useGLTF('./carModel/Door_r3f_02.gltf')
  const [open, setOpen] = useState(true)
  const toggle = () => setOpen(value => !value)
  return (
    <div className="door-control">
      <HighlightCanvas active={active} camera={cameras[0]}>
        <Suspense fallback={null}>
          <CarAnimModel open={open} reduced={reduced} onToggle={toggle} />
        </Suspense>
      </HighlightCanvas>
      <button className="door-toggle" type="button" onClick={toggle}>
        {open ? 'close doors' : 'open doors'}
      </button>
    </div>
  )
}
