import { Canvas } from "@react-three/fiber"
import {
  Environment,
  Float,
  OrbitControls,
  useGLTF,
  useProgress,
} from "@react-three/drei"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import * as THREE from "three"
import { Suspense, useEffect, useRef } from "react"

function Loader() {
  const { progress } = useProgress()
  return (
    <div style={{ color: "#ffc300", fontWeight: 800, letterSpacing: "0.08em" }}>
      Loading car... {progress.toFixed(0)}%
    </div>
  )
}

function F1Model() {
  const { scene } = useGLTF("/models/f1-car.glb")

  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = new THREE.MeshStandardMaterial({
          color: "#ffc300",
          metalness: 0.7,
          roughness: 0.25,
        })
      }
    })
  }, [scene])

  return <primitive object={scene} />
}

export default function F1CarScene() {
  const controlsRef = useRef(null)
  const wrapRef = useRef(null)

  useEffect(() => {
    const handleMove = (e) => {
      if (!wrapRef.current) return
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      gsap.to(wrapRef.current, {
        x: nx * 18,
        y: ny * 9,
        duration: 0.9,
        ease: "power2.out",
      })
    }

    window.addEventListener("mousemove", handleMove)
    return () => window.removeEventListener("mousemove", handleMove)
  }, [])

  return (
    <div
      ref={wrapRef}
      style={{ width: "100%", height: "100%" }}
      onMouseEnter={() => {
        if (controlsRef.current) controlsRef.current.autoRotate = false
      }}
      onMouseLeave={() => {
        if (controlsRef.current) controlsRef.current.autoRotate = true
      }}
    >
      <Suspense fallback={<Loader />}>
        <Canvas
          camera={{ position: [0, 1.2, 5] }}
          style={{
            width: "100%",
            height: "100%",
            background: "transparent",
          }}
        >
          <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.7}>
            <F1Model />
          </Float>
          <OrbitControls
            ref={controlsRef}
            enableZoom={false}
            enablePan={false}
            autoRotate={true}
            autoRotateSpeed={0.9}
          />
          <Environment preset="night" />
          <directionalLight
            intensity={2.5}
            position={[5, 5, 3]}
            color="#ffc300"
          />
          <ambientLight intensity={0.3} />
        </Canvas>
      </Suspense>
    </div>
  )
}

useGLTF.preload("/models/f1-car.glb")
