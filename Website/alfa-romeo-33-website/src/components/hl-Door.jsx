import doorModel from '../models/door.glb?url'
import { Suspense, useRef, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import CarAnimModel from './carDoorAnim'
import HighlightCanvas from './HighlightCanvas'

export default function HLDoor({ active, reduced }) {
  const { cameras } = useGLTF(doorModel)
  const [open, setOpen] = useState(true)
  const button = useRef(null)
  const toggle = () => setOpen(value => !value)
  return (
    <div className="door-control">
      <HighlightCanvas active={active} camera={cameras[0]}>
        <Suspense fallback={null}>
          <CarAnimModel button={button} open={open} reduced={reduced} onToggle={toggle} />
        </Suspense>
      </HighlightCanvas>
      <button ref={button} className="door-toggle" type="button" onClick={toggle}>
        {open ? 'close doors' : 'open doors'}
      </button>
    </div>
  )
}
