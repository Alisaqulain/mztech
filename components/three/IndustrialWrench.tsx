'use client'

import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

export default function IndustrialWrench() {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const { viewport } = useThree()

  useFrame((state) => {
    if (meshRef.current) {
      // Continuous rotation
      meshRef.current.rotation.y += 0.005
      
      // Subtle float animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.1 : 1}
      >
        {/* Main Wrench Body */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.3, 1.5, 0.1]} />
          <meshStandardMaterial
            color={hovered ? '#A00000' : '#8B0000'}
            metalness={0.9}
            roughness={0.1}
            emissive={hovered ? '#FF0000' : '#8B0000'}
            emissiveIntensity={hovered ? 0.3 : 0.1}
          />
        </mesh>

        {/* Wrench Head (Jaw) */}
        <mesh position={[0, 0.9, 0]} castShadow>
          <boxGeometry args={[0.5, 0.3, 0.1]} />
          <meshStandardMaterial
            color="#C0C0C0"
            metalness={0.95}
            roughness={0.05}
          />
        </mesh>

        {/* Handle Grip */}
        <mesh position={[0, -0.8, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.4, 16]} />
          <meshStandardMaterial
            color="#0A0A0A"
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>

        {/* Decorative Gear Elements */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh
            key={i}
            position={[0, -0.3 + i * 0.25, 0.06]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
          >
            <torusGeometry args={[0.15, 0.02, 8, 16]} />
            <meshStandardMaterial
              color="#C0C0C0"
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        ))}
      </group>
    </Float>
  )
}


