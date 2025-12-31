'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'
import { Box, Cylinder, Sphere } from '@react-three/drei'

interface ServiceIcon3DProps {
  type: 'handyman' | 'electrical' | 'plumbing' | 'painting' | 'ac' | 'tiling'
  position: [number, number, number]
}

const iconConfigs = {
  handyman: { color: '#8B0000', shape: 'box' },
  electrical: { color: '#FFD700', shape: 'sphere' },
  plumbing: { color: '#3B82F6', shape: 'cylinder' },
  painting: { color: '#A00000', shape: 'box' },
  ac: { color: '#06B6D4', shape: 'cylinder' },
  tiling: { color: '#C0C0C0', shape: 'box' },
}

export default function ServiceIcon3D({ type, position }: ServiceIcon3DProps) {
  const meshRef = useRef<Mesh>(null)
  const config = iconConfigs[type]

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2
    }
  })

  return (
    <group ref={meshRef} position={position}>
      {config.shape === 'box' && (
        <Box args={[0.4, 0.4, 0.4]} castShadow>
          <meshStandardMaterial color={config.color} metalness={0.8} roughness={0.2} emissive={config.color} emissiveIntensity={0.3} />
        </Box>
      )}
      {config.shape === 'sphere' && (
        <Sphere args={[0.3]} castShadow>
          <meshStandardMaterial color={config.color} metalness={0.8} roughness={0.2} emissive={config.color} emissiveIntensity={0.3} />
        </Sphere>
      )}
      {config.shape === 'cylinder' && (
        <Cylinder args={[0.25, 0.25, 0.5]} castShadow>
          <meshStandardMaterial color={config.color} metalness={0.8} roughness={0.2} emissive={config.color} emissiveIntensity={0.3} />
        </Cylinder>
      )}
    </group>
  )
}

