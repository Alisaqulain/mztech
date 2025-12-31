'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'
import * as THREE from 'three'

interface FloatingIconProps {
  position: [number, number, number]
  icon: React.ReactNode
  speed?: number
}

export default function FloatingIcon({ position, icon, speed = 1 }: FloatingIconProps) {
  const meshRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3
      meshRef.current.rotation.y += 0.01 * speed
    }
  })

  return (
    <group ref={meshRef} position={position}>
      {icon}
    </group>
  )
}


