import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cloud, Sky, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Floating clouds component
const FloatingClouds = ({ count = 15 }) => {
  const cloudRefs = useRef<THREE.Group[]>([]);
  
  const clouds = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 30,
        Math.random() * 8 + 2,
        (Math.random() - 0.5) * 20 - 5
      ] as [number, number, number],
      scale: Math.random() * 0.8 + 0.3,
      speed: Math.random() * 0.003 + 0.001,
      opacity: Math.random() * 0.4 + 0.1
    }));
  }, [count]);

  useFrame((state) => {
    cloudRefs.current.forEach((cloud, i) => {
      if (cloud) {
        cloud.position.x += clouds[i].speed;
        if (cloud.position.x > 15) {
          cloud.position.x = -15;
        }
        cloud.position.y += Math.sin(state.clock.elapsedTime + i) * 0.002;
      }
    });
  });

  return (
    <>
      {clouds.map((cloud, i) => (
        <group
          key={i}
          ref={(el) => el && (cloudRefs.current[i] = el)}
          position={cloud.position}
          scale={cloud.scale}
        >
          <Cloud
            opacity={cloud.opacity}
            speed={0.2}
            bounds={[6, 2, 6]}
            segments={20}
          />
        </group>
      ))}
    </>
  );
};

// Ocean waves particles
const OceanParticles = () => {
  const particleCount = 100;
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = Math.random() * 2 - 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return positions;
  }, []);

  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i * 0.1) * 0.01;
      }
      
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#87CEEB"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Beach scene
export const BeachScene = () => {
  return (
    <Canvas camera={{ position: [0, 2, 8], fov: 60 }}>
      <Sky sunPosition={[100, 20, 100]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      
      <FloatingClouds count={12} />
      <OceanParticles />
      
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
        <Sparkles
          count={50}
          scale={[20, 10, 20]}
          size={3}
          speed={0.3}
          color="#FFD700"
        />
      </Float>
    </Canvas>
  );
};