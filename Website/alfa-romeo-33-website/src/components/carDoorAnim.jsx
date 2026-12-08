import doorModel from '../models/door.glb?url'
import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PerspectiveCamera, useGLTF } from '@react-three/drei'
import { AnimationMixer, LoopOnce, Vector3 } from 'three'
import useMatcapMaterial from './matcapMaterial'

export default function CarAnimModel({ button, open, reduced, onToggle }) {
  const group = useRef()
  const grille = useRef()
  const projected = useMemo(() => new Vector3(), [])
  const lastX = useRef(null)
  const { nodes, animations } = useGLTF(doorModel)
  const matcapMaterial = useMatcapMaterial()
  const mixer = useMemo(() => new AnimationMixer(), [])
  const playing = useRef([])
  const invalidate = useThree(state => state.invalidate)

  useEffect(() => {
    const root = group.current
    return () => {
      mixer.stopAllAction()
      mixer.uncacheRoot(root)
      playing.current = []
    }
  }, [mixer])

  useEffect(() => {
    const previous = playing.current
    playing.current = ['Left', 'Right'].map((side, i) => {
      const name = `Door_${side}_${open ? 'Open' : 'Close'}`
      const action = mixer.clipAction(animations.find(clip => clip.name === name), group.current)
      action.reset().setLoop(LoopOnce, 1).play()
      action.clampWhenFinished = true
      if (reduced) {
        if (previous[i] !== action) previous[i]?.stop()
        action.time = action.getClip().duration
      } else if (previous[i] && previous[i] !== action) {
        previous[i].crossFadeTo(action, 0.2, false)
      }
      return action
    })
    invalidate()
  }, [open, reduced, animations, mixer, invalidate])

  useFrame((state, delta) => {
    if (grille.current && button.current && state.camera.name === 'Cam_Front') {
      state.camera.updateWorldMatrix(true, false)
      grille.current.getWorldPosition(projected).project(state.camera)
      const x = (projected.x + 1) * 50
      if (x !== lastX.current) {
        button.current.style.setProperty('--grille-x', x + '%')
        button.current.style.visibility = 'visible'
        lastX.current = x
      }
    }
    if (!playing.current.some(action => action.isRunning())) return
    // A demand frame can follow seconds of idle time. Keep the first step small.
    mixer.update(Math.min(delta, 1 / 20))
    if (playing.current.some(action => action.isRunning())) state.invalidate()
  })

  return (
    <>
      <group ref={group} dispose={null} onClick={event => { if (event.delta <= 4) onToggle() }}>
        <group
          name="Scene"
          position={[0.46, 0, 0.7]}
          rotation={[0, 0.44, 0]}
          scale={1}
        >
          <group name="AlfaRomeo33" rotation={[1.57, 0, 0]} scale={0.01}>
            <group
              name="Door_Left"
              position={[9.48, -1.87, -102.29]}
              rotation={[0.24, -0.27, 0.73]}
            >
              <mesh
                name="Body_doors"
                geometry={nodes.Body_doors.geometry}
                material={matcapMaterial}
                position={[12.25, 7.12, 47.55]}
                rotation={[-1.86, 0.64, 0.46]}
                scale={100}
              />
              <mesh
                name="Glass_doors_01"
                geometry={nodes.Glass_doors_01.geometry}
                material={matcapMaterial}
                position={[-12.55, -4.47, 14.43]}
                rotation={[-1.86, 0.64, 0.46]}
                scale={100}
              />
            </group>
            <group
              name="Door_Right"
              position={[-9.48, -1.87, -102.29]}
              rotation={[0.25, 0.28, -0.73]}
            >
              <mesh
                name="Body_doors_2"
                geometry={nodes.Body_doors_2.geometry}
                material={matcapMaterial}
                position={[-12.88, 7.12, 47.38]}
                rotation={[-1.87, -0.64, -0.48]}
                scale={100}
              />
              <mesh
                name="Glass_doors_01_2"
                geometry={nodes.Glass_doors_01_2.geometry}
                material={matcapMaterial}
                position={[11.56, -5.18, 14.28]}
                rotation={[-1.87, -0.64, -0.48]}
                scale={100}
              />
            </group>
            <mesh
              name="Car_Body_Still"
              geometry={nodes.Car_Body_Still.geometry}
              material={matcapMaterial}
              position={[0, 195.78, -24.79]}
            >
              {/* Center of the fixed grille badge in the body mesh's coordinates. */}
              <object3D ref={grille} position={[0, 0.4, -2.55]} />
            </mesh>
          </group>
        </group>
        <PerspectiveCamera
          name="Cam_Front"
          makeDefault={true}
          far={1000}
          near={0.1}
          fov={17.06}
          position={[2.88, 0.82, 5.76]}
          rotation={[-0.04, 0.5, 0.02]}
        />
      </group>
    </>
  )
}
