import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Billboard, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SKILLS_LIST } from '../../data/portfolioData';

function createSkillNodeTexture(label, accentColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = 'rgba(10, 15, 44, 0.92)';
  ctx.fillRect(0, 0, 256, 96);

  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 88);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 49);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function fibonacciPoint(index, total, radius) {
  const phi = Math.acos(1 - (2 * (index + 0.5)) / total);
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  return [
    radius * Math.cos(theta) * Math.sin(phi),
    radius * Math.sin(theta) * Math.sin(phi),
    radius * Math.cos(phi),
  ];
}

function RotatingTechSphere() {
  const groupRef = useRef(null);

  const nodes = useMemo(() => {
    return SKILLS_LIST.map((skill, idx) => ({
      ...skill,
      pos: fibonacciPoint(idx, SKILLS_LIST.length, 2.35),
      texture: createSkillNodeTexture(skill.name, skill.color),
    }));
  }, []);

  useEffect(() => {
    return () => {
      nodes.forEach((n) => n.texture?.dispose());
    };
  }, [nodes]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.0004) * 0.14;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 4, 4]} intensity={2.2} color="#7C3AED" />
      <pointLight position={[-4, -3, 3]} intensity={2.2} color="#22D3EE" />

      <group ref={groupRef}>
        {/* Inner glowing wireframe geodesic sphere */}
        <mesh>
          <icosahedronGeometry args={[1.65, 2]} />
          <meshBasicMaterial color="#7C3AED" wireframe transparent opacity={0.38} />
        </mesh>

        <mesh>
          <sphereGeometry args={[1.1, 24, 24]} />
          <meshStandardMaterial
            color="#0A0F2C"
            emissive="#22D3EE"
            emissiveIntensity={0.22}
            roughness={0.3}
            metalness={0.7}
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Orbiting Skill Badges distributed on Sphere */}
        {nodes.map((node) => (
          <group key={node.name} position={node.pos}>
            <Billboard follow>
              <mesh>
                <planeGeometry args={[1.12, 0.42]} />
                <meshBasicMaterial map={node.texture} transparent />
              </mesh>
            </Billboard>
          </group>
        ))}
      </group>
    </>
  );
}

export default function SkillsSphere3D({ isMobile = false }) {
  return (
    <Canvas
      dpr={[1, isMobile ? 1.2 : 1.6]}
      camera={{ position: [0, 0, 5.8], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <RotatingTechSphere />
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />
    </Canvas>
  );
}
