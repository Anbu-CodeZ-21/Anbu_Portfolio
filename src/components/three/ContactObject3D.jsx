import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Edges,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  RoundedBox,
  Sparkles,
} from '@react-three/drei';
import * as THREE from 'three';

function createLuxuryLetterAGeometry() {
  const shape = new THREE.Shape();

  // Bold, unmistakable luxury serif "A" silhouette
  shape.moveTo(-0.92, -0.92);
  shape.lineTo(-0.92, -0.82);
  shape.lineTo(-0.72, -0.82);
  shape.lineTo(-0.14, 0.88);
  shape.lineTo(0.14, 0.88);
  shape.lineTo(0.72, -0.82);
  shape.lineTo(0.92, -0.82);
  shape.lineTo(0.92, -0.92);
  shape.lineTo(0.36, -0.92);
  shape.lineTo(0.36, -0.82);
  shape.lineTo(0.5, -0.82);
  shape.lineTo(0.32, -0.32);
  shape.lineTo(-0.32, -0.32);
  shape.lineTo(-0.5, -0.82);
  shape.lineTo(-0.36, -0.82);
  shape.lineTo(-0.36, -0.92);
  shape.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-0.22, -0.1);
  hole.lineTo(0.22, -0.1);
  hole.lineTo(0, 0.56);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.035,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

function CrownedLetterA() {
  const letterGeo = useMemo(() => createLuxuryLetterAGeometry(), []);

  const crownSpireAngles = useMemo(
    () => [0, 1, 2, 3, 4].map((i) => (i / 5) * Math.PI * 2),
    []
  );

  useEffect(() => {
    return () => {
      letterGeo.dispose();
    };
  }, [letterGeo]);

  return (
    <group position={[0, -0.08, 0]} scale={0.86}>
      {/* Luxury Metallic Sculpted "A" */}
      <mesh geometry={letterGeo} castShadow>
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#7C3AED"
          emissiveIntensity={0.28}
          metalness={0.94}
          roughness={0.12}
        />
      </mesh>

      {/* Subtle Neon Cyan Rim Accent Layer */}
      <mesh geometry={letterGeo} scale={[1.03, 1.03, 0.6]}>
        <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.18} />
      </mesh>

      {/* 3D Jeweled Crown Perched on Top-Right of "A" */}
      <group position={[0.36, 0.92, 0]} rotation={[0.1, 0, -0.36]}>
        {/* Crown Band */}
        <mesh>
          <cylinderGeometry args={[0.3, 0.25, 0.14, 24]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive="#7C3AED"
            emissiveIntensity={0.35}
            metalness={0.92}
            roughness={0.14}
          />
        </mesh>

        {/* Glowing Jewel Rim */}
        <mesh position={[0, -0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.275, 0.024, 12, 32]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={1.1}
            metalness={0.7}
            roughness={0.15}
          />
        </mesh>

        {/* 5 Crown Spires & Faceted Crystal Gems */}
        {crownSpireAngles.map((angle, idx) => {
          const r = 0.24;
          const x = Math.cos(angle) * r;
          const z = Math.sin(angle) * r;
          const isCyan = idx % 2 === 0;
          const gemColor = isCyan ? '#22D3EE' : '#7C3AED';
          return (
            <group key={idx} position={[x, 0.18, z]}>
              <mesh>
                <coneGeometry args={[0.058, 0.24, 8]} />
                <meshStandardMaterial
                  color="#FFFFFF"
                  metalness={0.9}
                  roughness={0.15}
                />
              </mesh>
              <mesh position={[0, 0.15, 0]}>
                <octahedronGeometry args={[0.062, 0]} />
                <meshStandardMaterial
                  color={gemColor}
                  emissive={gemColor}
                  emissiveIntensity={1.35}
                  metalness={0.4}
                  roughness={0.1}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

function MirrorCubeShowcase({ isMobile }) {
  const boxGroupRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (boxGroupRef.current) {
      // Keep "A" upright & unmistakably readable while showcasing 3D mirror cube depth
      boxGroupRef.current.rotation.y = Math.sin(t * 0.55) * 0.58;
      boxGroupRef.current.rotation.x = Math.sin(t * 0.4) * 0.08 + 0.06;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3.2, 3.2, 3.8]} intensity={2.6} color="#22D3EE" />
      <pointLight position={[-3.2, -2.4, 3.5]} intensity={2.6} color="#7C3AED" />
      <pointLight position={[0, 3.8, -2.5]} intensity={1.8} color="#FFFFFF" />

      {/* Offline Studio Reflections so mirror cube & metallic "A" gleam realistically */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3}
          color="#FFFFFF"
          position={[0, 4, 3]}
          scale={[6, 2, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#22D3EE"
          position={[4, 0, 2]}
          scale={[3, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#7C3AED"
          position={[-4, 0, 2]}
          scale={[3, 6, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.35}>
        <group ref={boxGroupRef}>
          {/* Unmistakable Crowned "A" Inside the Mirror Cube */}
          <CrownedLetterA />

          {/* Mirrored Pedestal Floor Plate Inside Cube */}
          <mesh position={[0, -1.16, 0]}>
            <boxGeometry args={[2.28, 0.06, 2.28]} />
            <meshStandardMaterial
              color="#0D1438"
              metalness={0.96}
              roughness={0.06}
              emissive="#7C3AED"
              emissiveIntensity={0.14}
            />
          </mesh>

          {/* Outer Glass / Mirror Cube Box */}
          <RoundedBox args={[2.52, 2.52, 2.52]} radius={0.08} smoothness={4}>
            <meshPhysicalMaterial
              color="#0A0F2C"
              transparent
              opacity={0.18}
              metalness={0.32}
              roughness={0.05}
              clearcoat={1}
              clearcoatRoughness={0.04}
              reflectivity={1}
              ior={1.5}
              depthWrite={false}
            />
            <Edges threshold={15} color="#22D3EE" />
          </RoundedBox>

          {/* Inner Violet Mirror Frame Lines */}
          <mesh>
            <boxGeometry args={[2.38, 2.38, 2.38]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            <Edges threshold={15} color="#7C3AED" />
          </mesh>
        </group>
      </Float>

      <Sparkles
        count={isMobile ? 16 : 34}
        scale={3.6}
        size={2.2}
        speed={0.4}
        color="#FFFFFF"
      />
      <Sparkles
        count={isMobile ? 12 : 24}
        scale={3.4}
        size={2.0}
        speed={0.35}
        color="#22D3EE"
      />
    </>
  );
}

export default function ContactObject3D({ isMobile = false }) {
  return (
    <Canvas
      dpr={[1, isMobile ? 1.25 : 1.75]}
      camera={{ position: [0, 0.15, 4.9], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <MirrorCubeShowcase isMobile={isMobile} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.6}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 1.75}
      />
    </Canvas>
  );
}
