import { useEffect, useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import { DoubleSide, MeshMatcapMaterial } from 'three'

// Same 256px texture used by the original useMatcapTexture call:
// emmelleppi/matcaps @ 9b36ccaaf0a24881a39062d05566c9e92be4aa0d, directory 256.
export default function useMatcapMaterial() {
  const matcap = useTexture('./matcaps/070B0C_B2C7CE_728FA3_5B748B-256px.png')
  const material = useMemo(() => new MeshMatcapMaterial({
    matcap, color: '#ff6d63', side: DoubleSide,
  }), [matcap])
  useEffect(() => () => material.dispose(), [material])
  return material
}
