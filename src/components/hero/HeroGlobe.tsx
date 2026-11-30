
import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'

function GlobeModel() {
  const globeRef = useRef<THREE.Group>(null)

  // Animate the globe on every rendered frame.
  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.12
    }
  })

  return (
    <group ref={globeRef}>
      {/* Main globe */}
      <mesh>
        <sphereGeometry args={[1.35, 64, 64]} />
        <meshStandardMaterial
          color="#10365b"
          roughness={0.65}
          metalness={0.4}
        />
      </mesh>

      {/* Wireframe grid */}
      <mesh>
        <sphereGeometry args={[1.36, 32, 32]} />
        <meshBasicMaterial
          color="#16bdf4"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Atmospheric glow */}
      <mesh>
        <sphereGeometry args={[1.44, 64, 64]} />
        <meshBasicMaterial
          color="#16bdf4"
          side={THREE.BackSide}
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Orbital ring */}
      <mesh rotation={[1.1, 0.3, 0.4]}>
        <torusGeometry args={[1.85, 0.008, 16, 120]} />
        <meshBasicMaterial
          color="#16bdf4"
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Second orbital ring */}
      <mesh rotation={[0.5, 1.2, 0.2]}>
        <torusGeometry args={[1.65, 0.004, 16, 120]} />
        <meshBasicMaterial
          color="#6b9dff"
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  )
}

export default function HeroGlobe() {
  return (
    <div className="globe-container">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.6} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
          color="#b9eaff"
        />

        <pointLight
          position={[-4, -2, -3]}
          intensity={15}
          color="#16bdf4"
        />

        {/* Globe and background stars */}
        <Suspense fallback={null}>
          <GlobeModel />

          <Stars
            radius={50}
            depth={30}
            count={1200}
            factor={2}
            saturation={0}
            fade
            speed={0.5}
          />
        </Suspense>

        {/* Interactive camera controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          rotateSpeed={0.5}
        />
      </Canvas>

      <div className="globe-label">
        <span className="status-dot" />
        EXPLORING THE DIGITAL FRONTIER
      </div>
    </div>
  )
}
