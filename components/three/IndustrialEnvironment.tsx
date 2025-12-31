'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Box, Cylinder, Torus } from '@react-three/drei'

export default function IndustrialEnvironment() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {/* Abstract machinery elements */}
      <Box args={[0.5, 2, 0.5]} position={[-3, 0, -2]} castShadow>
        <meshStandardMaterial color="#8B0000" metalness={0.8} roughness={0.2} />
      </Box>
      <Cylinder args={[0.3, 0.3, 1.5]} position={[3, 0, -2]} castShadow>
        <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
      </Cylinder>
      <Torus args={[0.8, 0.2, 16, 100]} position={[0, 1, -3]} castShadow>
        <meshStandardMaterial color="#8B0000" metalness={0.7} roughness={0.3} />
      </Torus>
      <Box args={[1, 0.3, 1]} position={[-2, -0.5, 1]} castShadow>
        <meshStandardMaterial color="#1A1A1A" metalness={0.5} roughness={0.4} />
      </Box>
    </group>
  )
}

