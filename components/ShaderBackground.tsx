'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function ShaderPlane() {
  const meshRef = useRef<THREE.Mesh>(null!)
  const materialRef = useRef<THREE.ShaderMaterial>(null!)

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `

  const fragmentShader = `
    uniform float uTime;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    uniform vec3 uColor3;
    varying vec2 vUv;
    
    void main() {
      vec2 uv = vUv;
      
      // Create animated wave pattern
      float wave1 = sin(uv.x * 10.0 + uTime * 0.5) * 0.5 + 0.5;
      float wave2 = sin(uv.y * 8.0 + uTime * 0.3) * 0.5 + 0.5;
      float wave3 = sin((uv.x + uv.y) * 6.0 + uTime * 0.7) * 0.5 + 0.5;
      
      // Mix colors based on waves
      vec3 color = mix(uColor1, uColor2, wave1);
      color = mix(color, uColor3, wave2 * 0.5);
      
      // Add some glow effect
      float glow = sin(uTime + uv.x * 5.0 + uv.y * 5.0) * 0.3 + 0.7;
      color *= glow;
      
      // Add depth with distance from center
      float dist = distance(uv, vec2(0.5));
      color *= (1.0 - dist * 0.5);
      
      gl_FragColor = vec4(color, 0.15);
    }
  `

  const uniforms = {
    uTime: { value: 0 },
    uColor1: { value: new THREE.Color('#0ea5e9') },
    uColor2: { value: new THREE.Color('#8b5cf6') },
    uColor3: { value: new THREE.Color('#ec4899') },
  }

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[10, 10, 32, 32]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
      />
    </mesh>
  )
}

export default function ShaderBackground() {
  return (
    <div className="fixed inset-0 -z-0">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ShaderPlane />
      </Canvas>
    </div>
  )
}

