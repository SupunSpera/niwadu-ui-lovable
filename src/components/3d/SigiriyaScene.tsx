import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cloud, Sky, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Ancient floating stones
const FloatingStones = () => {
  const stoneRefs = useRef<THREE.Mesh[]>([]);
  
  const stones = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 25,
        Math.random() * 5 + 8,
        (Math.random() - 0.5) * 20 - 3
      ] as [number, number, number],
      scale: Math.random() * 0.5 + 0.2,
      rotationSpeed: (Math.random() - 0.5) * 0.005
    }));
  }, []);

  useFrame((state) => {
    stoneRefs.current.forEach((stone, i) => {
      if (stone) {
        stone.rotation.x += stones[i].rotationSpeed;
        stone.rotation.y += stones[i].rotationSpeed * 0.7;
        stone.position.y += Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.01;
      }
    });
  });

  return (
    <>
      {stones.map((stone, i) => (
        <mesh
          key={i}
          ref={(el) => el && (stoneRefs.current[i] = el)}
          position={stone.position}
          scale={stone.scale}
        >
          <dodecahedronGeometry args={[0.8]} />
          <meshStandardMaterial
            color="#8B4513"
            roughness={0.8}
            metalness={0.2}
          />
        </mesh>
      ))}
    </>
  );
};

// Misty fog particles
const MysticFog = () => {
  const fogRef = useRef<THREE.Points>(null);
  const particleCount = 200;
  
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = Math.random() * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (fogRef.current) {
      const positions = fogRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += Math.sin(state.clock.elapsedTime * 0.2 + i * 0.1) * 0.02;
        positions[i * 3 + 1] += 0.01;
        
        if (positions[i * 3 + 1] > 15) {
          positions[i * 3 + 1] = 0;
        }
      }
      
      fogRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={fogRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.3}
        color="#D2B48C"
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Animated Sigiriya Rock
const SigiriyaRock = () => {
  const rockRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (rockRef.current) {
      // Gentle breathing/pulsing animation for the ancient rock
      rockRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02);
      
      // Slight floating motion
      rockRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      
      // Very subtle rotation to show majesty
      rockRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return (
    <group ref={rockRef} position={[0, 5, -8]}>
      {/* Main rock formation */}
      <mesh>
        <cylinderGeometry args={[3, 4, 8, 8]} />
        <meshStandardMaterial
          color="#8B4513"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
      
      {/* Top plateau */}
      <mesh position={[0, 4.5, 0]}>
        <cylinderGeometry args={[2.5, 3, 1, 8]} />
        <meshStandardMaterial
          color="#A0522D"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      
      {/* Ancient structures on top */}
      <mesh position={[0, 5.5, 0]}>
        <boxGeometry args={[1, 0.5, 1]} />
        <meshStandardMaterial
          color="#DAA520"
          emissive="#FFD700"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
};

// Sigiriya scene
export const SigiriyaScene = () => {
  return (
    <Canvas camera={{ position: [0, 3, 10], fov: 60 }}>
      <Sky sunPosition={[100, 20, 100]} turbidity={8} rayleigh={6} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} color="#FFA500" />
      
      <SigiriyaRock />
      <FloatingStones />
      <MysticFog />
      
      <Float speed={1} rotationIntensity={0.05} floatIntensity={0.1}>
        <Sparkles
          count={30}
          scale={[30, 15, 30]}
          size={2}
          speed={0.2}
          color="#DAA520"
        />
      </Float>
      
      {/* Ancient temple glow */}
      <group position={[0, 2, -5]}>
        <pointLight color="#FFD700" intensity={0.5} distance={20} />
      </group>
    </Canvas>
  );
};