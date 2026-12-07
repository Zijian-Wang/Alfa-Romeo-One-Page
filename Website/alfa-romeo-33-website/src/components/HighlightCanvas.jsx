import { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'

function WakeOnEntry({ active }) {
  const invalidate = useThree(state => state.invalidate)
  useEffect(() => { if (active) invalidate() }, [active, invalidate])
  return null
}

export default function HighlightCanvas({ active, children, ...props }) {
  return (
    <Canvas {...props} frameloop={active ? 'demand' : 'never'}>
      <WakeOnEntry active={active} />
      {children}
    </Canvas>
  )
}
