import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cloud, Sky, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Sacred mountain peak
const SacredPeak = () => {
  const peakRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (peakRef.current) {
      // Gentle breathing motion for the sacred mountain
      peakRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.3) * 0.015);
      
      // Subtle rotation to show the pyramid shape
      peakRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.02;
    }
  });

  return (
    <group ref={peakRef} position={[0, 3, -10]}>
      {/* Main pyramid peak */}
      <mesh>
        <coneGeometry args={[5, 10, 6]} />
        <meshStandardMaterial
          color="#4A4A4A"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      
      {/* Sacred footprint on top */}
      <mesh position={[0, 5.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.5]} />
        <meshStandardMaterial
          color="#FFD700"
          emissive="#FFD700"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
};

// Pilgrims climbing (represented as moving lights)
const ClimbingPilgrims = () => {
  const pilgrimRef = useRef<THREE.Points>(null);
  const particleCount = 15;
  
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 3 - (i / particleCount) * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (i / particleCount) * 8;
      positions[i * 3 + 2] = Math.sin(angle) * radius - 10;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (pilgrimRef.current) {
      const positions = pilgrimRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += 0.005; // Slowly climbing up
        
        if (positions[i * 3 + 1] > 8) {
          positions[i * 3 + 1] = 0; // Reset to bottom
        }
      }
      
      pilgrimRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pilgrimRef}>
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
        color="#FFFF00"
        transparent
        opacity={0.8}
      />
    </points>
  );
};

// Morning mist
const MorningMist = () => {
  const mistRef = useRef<THREE.Points>(null);
  const particleCount = 100;
  
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = Math.random() * 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (mistRef.current) {
      const positions = mistRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += 0.01; // Rising mist
        positions[i * 3] += Math.sin(state.clock.elapsedTime * 0.2 + i) * 0.005;
        
        if (positions[i * 3 + 1] > 10) {
          positions[i * 3 + 1] = 0;
        }
      }
      
      mistRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={mistRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.4}
        color="#E6E6FA"
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Adam's Peak scene
export const AdamsPeakScene = () => {
  return (
    <Canvas camera={{ position: [0, 5, 15], fov: 60 }}>
      <Sky sunPosition={[50, 10, 100]} turbidity={15} rayleigh={2} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 10, 5]} intensity={0.6} color="#FFA500" />
      
      <SacredPeak />
      <ClimbingPilgrims />
      <MorningMist />
      
      <Float speed={0.8} rotationIntensity={0.03} floatIntensity={0.08}>
        <Sparkles
          count={20}
          scale={[25, 15, 20]}
          size={2}
          speed={0.15}
          color="#FFD700"
        />
      </Float>
      
      {/* Sacred glow from the peak */}
      <group position={[0, 8, -10]}>
        <pointLight color="#FFD700" intensity={0.8} distance={25} />
      </group>
    </Canvas>
  );
};