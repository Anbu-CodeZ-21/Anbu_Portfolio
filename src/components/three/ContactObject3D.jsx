import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function createLetterAGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.95, -1.1);
  shape.lineTo(-0.56, -1.1);
  shape.lineTo(-0.38, -0.52);
  shape.lineTo(0.38, -0.52);
  shape.lineTo(0.56, -1.1);
  shape.lineTo(0.95, -1.1);
  shape.lineTo(0.22, 1.1);
  shape.lineTo(-0.22, 1.1);
  shape.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-0.24, -0.18);
  hole.lineTo(0.24, -0.18);
  hole.lineTo(0, 0.58);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.36,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

function RollingLetterA() {
  const letterRef = useRef(null);
  const ringRef = useRef(null);

  const geometry = useMemo(() => createLetterAGeometry(), []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (letterRef.current) {
      // Smooth continuous rolling 3D rotation
      letterRef.current.rotation.y += delta * 1.1;
      letterRef.current.rotation.x = Math.sin(t * 0.8) * 0.25;
      letterRef.current.rotation.z = Math.cos(t * 0.6) * 0.12;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.45;
      ringRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.5) * 0.18;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 3, 4]} intensity={2.6} color="#7C3AED" />
      <pointLight position={[-3, -2, 3]} intensity={2.6} color="#22D3EE" />

      <Float speed={1.7} rotationIntensity={0.18} floatIntensity={0.45}>
        <mesh ref={letterRef} geometry={geometry} scale={0.95}>
          <meshStandardMaterial
            color="#7C3AED"
            emissive="#7C3AED"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.18}
          />
        </mesh>

        <mesh ref={ringRef}>
          <torusGeometry args={[1.65, 0.032, 16, 84]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={1.15}
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>
      </Float>
    </>
  );
}

export default function ContactObject3D({ isMobile = false }) {
  return (
    <Canvas
      dpr={[1, isMobile ? 1.2 : 1.6]}
      camera={{ position: [0, 0, 4.8], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <RollingLetterA />
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />
    </Canvas>
  );
}
