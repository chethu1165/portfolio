import { useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei/core/Float.js'
import FloatingObject from './FloatingObject'

function Studio({ dark, reduced, onReady }) {
  const gl = useThree((s) => s.gl)
  useEffect(() => {
    const lost = () => onReady(false),
      restored = () => onReady(true)
    gl.domElement.addEventListener('webglcontextlost', lost)
    gl.domElement.addEventListener('webglcontextrestored', restored)
    const frame = requestAnimationFrame(restored)
    return () => {
      cancelAnimationFrame(frame)
      gl.domElement.removeEventListener('webglcontextlost', lost)
      gl.domElement.removeEventListener('webglcontextrestored', restored)
      onReady(false)
    }
  }, [gl, onReady])
  return (
    <>
      <hemisphereLight intensity={dark ? 1.6 : 2.6} groundColor="#93aeff" />
      <directionalLight position={[-4, 6, 3]} intensity={3.5} />
      <directionalLight position={[3, -2, -2]} intensity={4} color="#729eff" />
      <Float speed={reduced ? 0 : 1.25} rotationIntensity={0} floatIntensity={0.45}>
        {[
          [-2.04, 1.63, 0.145],
          [2.24, -1.34, 0.2],
          [-1.55, -2.26, 0.086],
        ].map(([x, y, r]) => (
          <mesh key={x} position={[x, y, 1.4]}>
            <sphereGeometry args={[r, 28, 20]} />
            <meshStandardMaterial
              color={dark ? '#649fff' : '#426ffc'}
              roughness={0.23}
              metalness={0.23}
            />
          </mesh>
        ))}
      </Float>
    </>
  )
}

export default function HeroScene({ theme, active, reduced, pointer, onReady }) {
  const [enabled] = useState(() => {
    try {
      return !!document.createElement('canvas').getContext('webgl2')
    } catch {
      return false
    }
  })
  const [awake, setAwake] = useState(!document.hidden)
  const [small, setSmall] = useState(() => matchMedia('(max-width: 768px)').matches)
  useEffect(() => {
    const query = matchMedia('(max-width: 768px)')
    const resize = () => setSmall(query.matches)
    query.addEventListener('change', resize)
    return () => query.removeEventListener('change', resize)
  }, [])
  useEffect(() => {
    function update() {
      setAwake(!document.hidden)
    }
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])
  if (!enabled) return null
  const dark = theme === 'dark'
  return (
    <Canvas
      camera={{ fov: 33.4, position: [0, 0, 10] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      dpr={[1, small ? 1.25 : 1.7]}
      frameloop={active && awake && !reduced ? 'always' : 'demand'}
    >
      <Studio {...{ dark, reduced, onReady }} />
      <FloatingObject {...{ dark, reduced, pointer, small }} />
    </Canvas>
  )
}
