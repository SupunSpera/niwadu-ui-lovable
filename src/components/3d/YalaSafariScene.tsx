import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cloud, Sky, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Safari animals (represented as moving shapes)
const SafariAnimals = () => {
  const animalsRef = useRef<THREE.Group[]>([]);
  
  const animals = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 25,
        0.5,
        (Math.random() - 0.5) * 20
      ] as [number, number, number],
      speed: Math.random() * 0.01 + 0.005,
      direction: Math.random() * Math.PI * 2,
      type: i % 3 // 0: elephant, 1: leopard, 2: bird
    }));
  }, []);

  useFrame((state) => {
    animalsRef.current.forEach((animal, i) => {
      if (animal) {
        const animalData = animals[i];
        
        // Move animals around
        animal.position.x += Math.cos(animalData.direction) * animalData.speed;
        animal.position.z += Math.sin(animalData.direction) * animalData.speed;
        
        // Change direction occasionally
        if (Math.random() < 0.01) {
          animalData.direction += (Math.random() - 0.5) * 0.5;
        }
        
        // Keep within bounds
        if (Math.abs(animal.position.x) > 12) {
          animalData.direction = Math.PI - animalData.direction;
        }
        if (Math.abs(animal.position.z) > 10) {
          animalData.direction = -animalData.direction;
        }
        
        // Gentle bobbing motion
        animal.position.y = 0.5 + Math.sin(state.clock.elapsedTime * 2 + i) * 0.1;
      }
    });
  });

  return (
    <>
      {animals.map((animal, i) => (
        <group
          key={i}
          ref={(el) => el && (animalsRef.current[i] = el)}
          position={animal.position}
        >
          {animal.type === 0 && (
            // Elephant
            <>
              <mesh>
                <boxGeometry args={[1.5, 1, 2]} />
                <meshStandardMaterial color="#8B7D6B" />
              </mesh>
              <mesh position={[0, 0, 1.2]}>
                <sphereGeometry args={[0.3]} />
                <meshStandardMaterial color="#8B7D6B" />
              </mesh>
            </>
          )}
          {animal.type === 1 && (
            // Leopard
            <mesh>
              <boxGeometry args={[0.8, 0.5, 1.2]} />
              <meshStandardMaterial color="#DAA520" />
            </mesh>
          )}
          {animal.type === 2 && (
            // Bird
            <mesh>
              <sphereGeometry args={[0.2]} />
              <meshStandardMaterial color="#4169E1" />
            </mesh>
          )}
        </group>
      ))}
    </>
  );
};

// Savanna grass swaying
const SavannaGrass = () => {
  const grassRef = useRef<THREE.InstancedMesh>(null);
  const count = 200;
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  useFrame((state) => {
    if (grassRef.current) {
      for (let i = 0; i < count; i++) {
        const x = (Math.random() - 0.5) * 40;
        const z = (Math.random() - 0.5) * 30;
        const sway = Math.sin(state.clock.elapsedTime * 2 + i * 0.1) * 0.1;
        
        dummy.position.set(x, 0, z);
        dummy.rotation.z = sway;
        dummy.scale.setScalar(0.5 + Math.random() * 0.5);
        dummy.updateMatrix();
        
        grassRef.current.setMatrixAt(i, dummy.matrix);
      }
      grassRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={grassRef} args={[undefined, undefined, count]}>
      <cylinderGeometry args={[0.02, 0.02, 1]} />
      <meshStandardMaterial color="#228B22" />
    </instancedMesh>
  );
};

// Dust particles
const SafariDust = () => {
  const dustRef = useRef<THREE.Points>(null);
  const particleCount = 80;
  
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = Math.random() * 3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 25;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (dustRef.current) {
      const positions = dustRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.01;
        positions[i * 3 + 1] += 0.002;
        
        if (positions[i * 3 + 1] > 5) {
          positions[i * 3 + 1] = 0;
        }
      }
      
      dustRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={dustRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        color="#D2B48C"
        transparent
        opacity={0.4}
      />
    </points>
  );
};

// Yala Safari scene
export const YalaSafariScene = () => {
  return (
    <Canvas camera={{ position: [0, 3, 12], fov: 60 }}>
      <Sky sunPosition={[100, 10, 100]} turbidity={12} rayleigh={4} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={0.9} color="#FFA500" />
      
      <SafariAnimals />
      <SavannaGrass />
      <SafariDust />
      
      <Float speed={0.3} rotationIntensity={0.02} floatIntensity={0.03}>
        <Sparkles
          count={15}
          scale={[35, 8, 30]}
          size={1}
          speed={0.05}
          color="#DAA520"
        />
      </Float>
      
      {/* Warm savanna lighting */}
      <group position={[0, 2, 0]}>
        <pointLight color="#FF8C00" intensity={0.4} distance={20} />
      </group>
    </Canvas>
  );
};
