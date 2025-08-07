import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cloud, Sky, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Historic fort structure
const FortWalls = () => {
  const fortRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (fortRef.current) {
      // Gentle swaying motion for the ancient fort
      fortRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.01;
    }
  });

  return (
    <group ref={fortRef} position={[0, 1, -8]}>
      {/* Main fort wall */}
      <mesh>
        <boxGeometry args={[12, 4, 2]} />
        <meshStandardMaterial
          color="#8B7355"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
      
      {/* Fort towers */}
      <mesh position={[-5, 1, 0]}>
        <cylinderGeometry args={[1, 1, 6]} />
        <meshStandardMaterial color="#696969" />
      </mesh>
      
      <mesh position={[5, 1, 0]}>
        <cylinderGeometry args={[1, 1, 6]} />
        <meshStandardMaterial color="#696969" />
      </mesh>
      
      {/* Lighthouse */}
      <mesh position={[8, 3, 2]}>
        <cylinderGeometry args={[0.5, 0.5, 8]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FFFF99"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Lighthouse light */}
      <mesh position={[8, 7.5, 2]}>
        <sphereGeometry args={[0.8]} />
        <meshStandardMaterial
          color="#FFFF00"
          emissive="#FFFF00"
          emissiveIntensity={0.5}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
};

// Ships in the harbor
const HarborShips = () => {
  const shipsRef = useRef<THREE.Group[]>([]);
  
  const ships = useMemo(() => {
    return Array.from({ length: 3 }, (_, i) => ({
      position: [
        i * 8 - 8,
        0,
        i * 3 + 5
      ] as [number, number, number],
      bobSpeed: 0.5 + Math.random() * 0.3,
      bobAmount: 0.2 + Math.random() * 0.1
    }));
  }, []);

  useFrame((state) => {
    shipsRef.current.forEach((ship, i) => {
      if (ship) {
        const shipData = ships[i];
        // Bobbing motion on waves
        ship.position.y = Math.sin(state.clock.elapsedTime * shipData.bobSpeed + i) * shipData.bobAmount;
        ship.rotation.z = Math.sin(state.clock.elapsedTime * shipData.bobSpeed + i) * 0.05;
      }
    });
  });

  return (
    <>
      {ships.map((ship, i) => (
        <group
          key={i}
          ref={(el) => el && (shipsRef.current[i] = el)}
          position={ship.position}
        >
          {/* Ship hull */}
          <mesh>
            <boxGeometry args={[3, 1, 1]} />
            <meshStandardMaterial color="#8B4513" />
          </mesh>
          
          {/* Mast */}
          <mesh position={[0, 2, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 4]} />
            <meshStandardMaterial color="#654321" />
          </mesh>
          
          {/* Sail */}
          <mesh position={[0, 2, 0.3]} rotation={[0, 0.3, 0]}>
            <planeGeometry args={[2, 3]} />
            <meshStandardMaterial
              color="#F5F5DC"
              transparent
              opacity={0.8}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </>
  );
};

// Ocean waves
const OceanWaves = () => {
  const waveRef = useRef<THREE.Points>(null);
  const particleCount = 150;
  
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = -1 + Math.random() * 2;
      positions[i * 3 + 2] = Math.random() * 20;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (waveRef.current) {
      const positions = waveRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] = Math.sin(state.clock.elapsedTime * 2 + i * 0.1) * 0.3;
        positions[i * 3] += Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.01;
      }
      
      waveRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={waveRef}>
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
        color="#4682B4"
        transparent
        opacity={0.6}
      />
    </points>
  );
};

// Galle Fort scene
export const GalleFortScene = () => {
  return (
    <Canvas camera={{ position: [0, 4, 15], fov: 60 }}>
      <Sky sunPosition={[100, 20, 100]} turbidity={6} rayleigh={4} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <fog attach="fog" args={['#87CEEB', 10, 40]} />
      
      <FortWalls />
      <HarborShips />
      <OceanWaves />
      
      <Float speed={0.4} rotationIntensity={0.02} floatIntensity={0.04}>
        <Sparkles
          count={20}
          scale={[30, 10, 25]}
          size={1.5}
          speed={0.1}
          color="#FFD700"
        />
      </Float>
      
      {/* Lighthouse beam */}
      <group position={[8, 7, -6]}>
        <spotLight
          color="#FFFF00"
          intensity={0.8}
          distance={30}
          angle={Math.PI / 6}
          penumbra={0.5}
          target-position={[0, 0, 10]}
        />
      </group>
    </Canvas>
  );
};