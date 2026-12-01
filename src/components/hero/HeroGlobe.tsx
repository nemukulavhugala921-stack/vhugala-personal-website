import { useRef, useState, useMemo, Suspense } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'



function CityLights() {
  const lightsRef = useRef<THREE.Group>(null)

  const locations: [number, number, number][] = [
    [0.2, 0.8, 1.05],
    [-0.8, 0.3, 0.9],
    [0.9, -0.2, 0.85],
    [-0.4, -0.7, 0.95],
    [0.7, 0.6, -0.8],
    [-0.9, 0.1, -0.7],
    [0.1, -0.9, -0.9],
    [0.6, 0.4, 0.95],
  ]

  useFrame(({ clock }) => {
    if (lightsRef.current) {
      const pulse = 1 + Math.sin(clock.elapsedTime * 2) * 0.2
      lightsRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <group ref={lightsRef}>
      {locations.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshBasicMaterial
            color="#7df9ff"
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}


function ArcSignal({
  curve,
  offset,
}: {
  curve: THREE.QuadraticBezierCurve3
  offset: number
}) {
  const signalRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (signalRef.current) {
      const progress =
        (clock.elapsedTime * 0.12 + offset) % 1

      const position = curve.getPointAt(progress)

      signalRef.current.position.copy(position)
    }
  })

  return (
    <mesh ref={signalRef}>
      <sphereGeometry args={[0.035, 16, 16]} />
      <meshBasicMaterial
        color="#7df9ff"
        toneMapped={false}
      />
    </mesh>
  )
}



function NetworkArcs() {
  const connections: [THREE.Vector3, THREE.Vector3][] = [
    [
      new THREE.Vector3(0.2, 0.8, 1.05),
      new THREE.Vector3(-0.8, 0.3, 0.9),
    ],
    [
      new THREE.Vector3(0.9, -0.2, 0.85),
      new THREE.Vector3(-0.4, -0.7, 0.95),
    ],
    [
      new THREE.Vector3(0.6, 0.4, 0.95),
      new THREE.Vector3(-0.9, 0.1, -0.7),
    ],
  ]

  return (
    <group>
      {connections.map(([start, end], index) => {
        const midpoint = start
          .clone()
          .add(end)
          .multiplyScalar(0.5)

        midpoint.normalize().multiplyScalar(1.8)

        const curve = new THREE.QuadraticBezierCurve3(
          start,
          midpoint,
          end
        )

        const points = curve.getPoints(50)

        const geometry =
          new THREE.BufferGeometry().setFromPoints(points)

        const material = new THREE.LineBasicMaterial({
          color: '#16bdf4',
          transparent: true,
          opacity: 0.7,
        })

        return (
          <group key={index}>
            <primitive
              object={new THREE.Line(geometry, material)}
            />

            <ArcSignal
              curve={curve}
              offset={index / connections.length}
            />
          </group>
        )
      })}
    </group>
  )
}




function GlobeModel() {
  const globeRef = useRef<THREE.Group>(null)
 const earthTexture = useLoader(
  THREE.TextureLoader,
  '/textures/earth-map.svg'
)

const configuredEarthTexture = useMemo(() => {
  const texture = earthTexture.clone()
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}, [earthTexture])
  const [isHovered, setIsHovered] = useState(false)

  useFrame((_, delta) => {
    if (globeRef.current) {
      const targetSpeed = isHovered ? 0.3 : 0.12

      globeRef.current.rotation.y += delta * targetSpeed
    }
  })


  return (
   <group
        ref={globeRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
    >
      {/* Main globe */}
      <mesh>
        <sphereGeometry args={[1.35, 64, 64]} />
        <meshStandardMaterial
            map={configuredEarthTexture}
            roughness={0.8}
            metalness={0.15}
            emissive="#06243a"
            emissiveMap={configuredEarthTexture}
            emissiveIntensity={0.35}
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

     {/* Glowing digital locations */}
     <CityLights />

     {/* Global network connections */}
     <NetworkArcs />


      

      
        {/* Atmospheric glow */}
        <mesh>
        <sphereGeometry args={[1.48, 64, 64]} />
        <meshBasicMaterial
            color="#16bdf4"
            side={THREE.BackSide}
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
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

        <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate={true}
            rotateSpeed={0.5}
            autoRotate={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI * 2 / 3}
        />
      </Canvas>

      <div className="globe-label">
        <span className="status-dot" />
        EXPLORING THE DIGITAL FRONTIER
      </div>
    </div>
  )
}
