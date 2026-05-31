import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Vertex shader for the globe
const globeVertexShader = `
  varying vec2 vUv;
  varying float vDist;
  
  void main() {
    vUv = uv;
    vDist = length(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Fragment shader for the globe
const globeFragmentShader = `
  uniform float time;
  uniform vec3 colorNeon;
  uniform vec3 colorCore;
  
  varying vec2 vUv;
  varying float vDist;
  
  void main() {
    float pattern = step(0.5, fract(vUv.y * 20.0 + time * 0.1)) * step(0.5, fract(vUv.x * 20.0 - time * 0.2));
    float dist = smoothstep(0.0, 6.0, vDist);
    float coreGlow = 1.0 - dist;
    float neonEdges = pattern * (1.0 - dist);
    
    vec3 finalColor = mix(colorCore, colorNeon, neonEdges);
    finalColor += colorNeon * coreGlow * 0.5;
    
    gl_FragColor = vec4(finalColor, neonEdges * 0.8 + coreGlow * 0.2);
  }
`;

function Globe() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      colorNeon: { value: new THREE.Color(0.0, 1.0, 0.53) },
      colorCore: { value: new THREE.Color(0.05, 0.8, 0.4) },
    }),
    []
  );

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value += delta * 0.5;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[6, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={globeVertexShader}
        fragmentShader={globeFragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function ParticleRing() {
  const particlesRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 600;
    const positions = new Float32Array(count * 3);
    const R = 12;
    const r = 1.8;

    for (let i = 0; i < count; i++) {
      const u = Math.random() * Math.PI * 2;
      const v = Math.random() * Math.PI * 2;
      positions[i * 3] = (R + r * Math.cos(v)) * Math.cos(u);
      positions[i * 3 + 1] = (R + r * Math.cos(v)) * Math.sin(u);
      positions[i * 3 + 2] = r * Math.sin(v);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((_, delta) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.1 * delta;
      particlesRef.current.rotation.x += 0.05 * delta;
    }
  });

  return (
    <points ref={particlesRef} geometry={geometry}>
      <pointsMaterial
        color="#00ff88"
        size={0.1}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function NeonNetworkGlobe() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 18], fov: 45 }}
        style={{ background: '#0d0d0d' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight intensity={1.5} position={[10, 10, 10]} color="#ffffff" />
        <directionalLight intensity={0.5} position={[-10, -5, -10]} color="#ffffff" />
        <Globe />
        <ParticleRing />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
