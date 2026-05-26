import { Canvas, useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"

function Particles() {
  const geometryRef = useRef(null)

  const positions = useMemo(() => {
    const count = 250
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      arr[i3] = (Math.random() * 50 - 25)
      arr[i3 + 1] = (Math.random() * 24 - 12)
      arr[i3 + 2] = (Math.random() * 120 - 60)
    }
    return arr
  }, [])

  useFrame(() => {
    const geo = geometryRef.current
    if (!geo) return

    const pos = geo.attributes.position.array
    for (let i = 2; i < pos.length; i += 3) {
      pos[i] += 0.5
      if (pos[i] > 60) pos[i] = -60
    }
    geo.attributes.position.needsUpdate = true
  })

  return (
    <points>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffc300" size={0.05} transparent opacity={0.45} />
    </points>
  )
}

export default function SpeedParticles() {
  return (
    <Canvas
      style={{
        width: "100%",
        height: "100%",
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: "none",
        background: "transparent",
      }}
      camera={{ position: [0, 0, 20] }}
    >
      <Particles />
    </Canvas>
  )
}
