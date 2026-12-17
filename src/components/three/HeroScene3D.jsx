import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function MouseReactiveParticles({ pointerRef, isMobile }) {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const count = isMobile ? 60 : 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return arr;
  }, [isMobile]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef?.current?.x || 0;
    const py = pointerRef?.current?.y || 0;
    if (pointsRef.current) {
      pointsRef.current.rotation.y = THREE.MathUtils.lerp(
        pointsRef.current.rotation.y,
        px * 0.25 + t * 0.03,
        0.05
      );
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        -py * 0.15,
        0.05
      );
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#22D3EE" transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

export function HeroParticlesCanvas({ pointerRef, isMobile = false }) {
  return (
    <Canvas
      dpr={[1, isMobile ? 1.25 : 1.5]}
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <MouseReactiveParticles pointerRef={pointerRef} isMobile={isMobile} />
      <Sparkles count={isMobile ? 16 : 36} scale={9} size={2.2} speed={0.35} color="#7C3AED" />
    </Canvas>
  );
}

function GlowingRingMesh({ pointerRef }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef?.current?.x || 0;
    const py = pointerRef?.current?.y || 0;

    if (outerRef.current) {
      outerRef.current.rotation.z = t * 0.45;
      outerRef.current.rotation.y = THREE.MathUtils.lerp(outerRef.current.rotation.y, px * 0.35, 0.06);
      outerRef.current.rotation.x = THREE.MathUtils.lerp(outerRef.current.rotation.x, -py * 0.25 + 0.15, 0.06);
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = -t * 0.35;
      innerRef.current.rotation.x = Math.sin(t * 0.6) * 0.22;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 4]} intensity={2.5} color="#7C3AED" />
      <pointLight position={[-3, -2, 3]} intensity={2.5} color="#22D3EE" />
      <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.4}>
        <mesh ref={outerRef}>
          <torusGeometry args={[1.92, 0.045, 20, 96]} />
          <meshStandardMaterial
            color="#7C3AED"
            emissive="#7C3AED"
            emissiveIntensity={1.2}
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>
        <mesh ref={innerRef} rotation={[0.35, 0.2, 0]}>
          <torusGeometry args={[1.74, 0.025, 16, 84]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={1.2}
            metalness={0.8}
            roughness={0.15}
          />
        </mesh>
      </Float>
    </>
  );
}

export function HeroRingCanvas({ pointerRef, isMobile = false }) {
  return (
    <Canvas
      dpr={[1, isMobile ? 1.25 : 1.75]}
      camera={{ position: [0, 0, 5.1], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <GlowingRingMesh pointerRef={pointerRef} />
    </Canvas>
  );
}
