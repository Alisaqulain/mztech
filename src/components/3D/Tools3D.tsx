import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

export default function Tools3D() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005
    }
  })

  return (
    <group ref={groupRef}>
      {/* Floating Wrench */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[-2, 1, 0]} castShadow>
          <boxGeometry args={[0.3, 1.5, 0.1]} />
          <meshStandardMaterial
            color="#F97316"
            metalness={0.9}
            roughness={0.1}
            emissive="#F97316"
            emissiveIntensity={0.3}
          />
        </mesh>
      </Float>

      {/* Floating Gear */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={0.3}>
        <mesh position={[2, -1, 0]} rotation={[Math.PI / 4, 0, 0]} castShadow>
          <torusGeometry args={[0.8, 0.2, 16, 100]} />
          <meshStandardMaterial
            color="#38BDF8"
            metalness={0.9}
            roughness={0.1}
            emissive="#38BDF8"
            emissiveIntensity={0.3}
          />
        </mesh>
      </Float>

      {/* Floating Hammer */}
      <Float speed={2.5} rotationIntensity={0.3} floatIntensity={0.4}>
        <group position={[0, 1.5, -1]}>
          <mesh castShadow>
            <boxGeometry args={[0.2, 0.8, 0.2]} />
            <meshStandardMaterial color="#F97316" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.6, 0]} castShadow>
            <boxGeometry args={[0.4, 0.2, 0.3]} />
            <meshStandardMaterial color="#0F172A" metalness={0.5} roughness={0.3} />
          </mesh>
        </group>
      </Float>
    </group>
  )
}


