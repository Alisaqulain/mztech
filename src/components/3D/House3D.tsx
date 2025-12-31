import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface House3DProps {
  onPartClick: (part: string) => void
  selectedPart: string | null
}

export default function House3D({ onPartClick, selectedPart }: House3DProps) {
  const acRef = useRef<THREE.Mesh>(null) // Roof/AC
  const electricalRef = useRef<THREE.Mesh>(null) // Window/Lights
  const plumbingRef = useRef<THREE.Mesh>(null) // Door/Pipes

  useFrame((state) => {
    const time = state.clock.elapsedTime
    if (acRef.current) {
      acRef.current.rotation.y = Math.sin(time * 0.5) * 0.1
    }
  })

  const handleClick = (part: string, ref: React.RefObject<THREE.Mesh>) => {
    if (ref.current) {
      // Animate click
      ref.current.scale.setScalar(1.2)
      setTimeout(() => {
        if (ref.current) ref.current.scale.setScalar(1)
      }, 200)
    }
    onPartClick(part)
  }

  const getColor = (part: string) => {
    if (selectedPart === part) {
      return part === 'ac' || part === 'plumbing' ? '#38BDF8' : '#F97316'
    }
    return '#1E293B'
  }

  const getEmissive = (part: string) => {
    return selectedPart === part ? getColor(part) : '#000000'
  }

  return (
    <group>
      {/* Roof - AC Service */}
      <mesh
        ref={acRef}
        position={[0, 1.5, 0]}
        rotation={[0, 0, 0]}
        onClick={() => handleClick('ac', acRef)}
        castShadow
      >
        <coneGeometry args={[1.5, 0.8, 3]} />
        <meshStandardMaterial
          color={getColor('ac')}
          metalness={0.7}
          roughness={0.3}
          emissive={getEmissive('ac')}
          emissiveIntensity={selectedPart === 'ac' ? 0.5 : 0}
        />
      </mesh>

      {/* Main Structure */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial
          color="#1E293B"
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>

      {/* Window/Lights - Electrical */}
      <mesh
        ref={electricalRef}
        position={[0.6, 0.5, 1.01]}
        onClick={() => handleClick('electrical', electricalRef)}
        castShadow
      >
        <boxGeometry args={[0.6, 0.6, 0.02]} />
        <meshStandardMaterial
          color={getColor('electrical')}
          metalness={0.9}
          roughness={0.1}
          emissive={getEmissive('electrical')}
          emissiveIntensity={selectedPart === 'electrical' ? 0.8 : 0.2}
        />
      </mesh>

      {/* Door/Pipes - Plumbing */}
      <mesh
        ref={plumbingRef}
        position={[0, -0.5, 1.01]}
        onClick={() => handleClick('plumbing', plumbingRef)}
        castShadow
      >
        <boxGeometry args={[0.4, 0.8, 0.02]} />
        <meshStandardMaterial
          color={getColor('plumbing')}
          metalness={0.8}
          roughness={0.2}
          emissive={getEmissive('plumbing')}
          emissiveIntensity={selectedPart === 'plumbing' ? 0.5 : 0}
        />
      </mesh>
    </group>
  )
}
