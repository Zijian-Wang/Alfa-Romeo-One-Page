import curveModel from '../models/curve.glb?url'
import DemandPresentation from './DemandPresentation'
import HighlightCanvas from './HighlightCanvas'
import { useGLTF } from '@react-three/drei'
import CarStillModel from './carStill'
import { Suspense } from 'react'

export default function HLCurve({ active, reduced }) {
  const { cameras } = useGLTF(curveModel)

  return (
    <HighlightCanvas active={active} camera={cameras[0]}>
      <DemandPresentation
        enabled={!reduced}
        global
        config={{ mass: 1, tension: 100 }}
        snap={{ mass: 1, tension: 100 }}
        rotation={[-0.05, Math.PI / 12, 0.1]}
        polar={[-Math.PI / 8, Math.PI / 8]}
        azimuth={[-Math.PI / 4, Math.PI / 4]}
      >
        <Suspense fallback={null}>
          <CarStillModel />
        </Suspense>
      </DemandPresentation>
    </HighlightCanvas>
  )
}
