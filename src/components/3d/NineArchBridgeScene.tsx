import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cloud, Sky, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Moving train with carriages
const MovingTrain = () => {
  const trainRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (trainRef.current) {
      // Train moves smoothly along the bridge path
      const time = state.clock.elapsedTime;
      const speed = 0.8;
      
      // Calculate position along a curve (simulating the bridge path)
      const x = Math.sin(time * speed) * 15;
      const z = Math.cos(time * speed) * 8 - 2;
      const y = 3 + Math.sin(x * 0.1) * 0.3; // Bridge curve
      
      trainRef.current.position.set(x, y, z);
      trainRef.current.rotation.y = Math.atan2(
        Math.cos(time * speed) * 8,
        Math.cos(time * speed) * 15
      );
    }
  });

  return (
    <group ref={trainRef}>
      {/* Engine */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 1, 0.8]} />
        <meshStandardMaterial color="#2F4F4F" />
      </mesh>
      
      {/* Smokestack */}
      <mesh position={[0.8, 0.8, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.6]} />
        <meshStandardMaterial color="#1C1C1C" />
      </mesh>
      
      {/* Carriages */}
      <mesh position={[-2.5, 0, 0]}>
        <boxGeometry args={[1.8, 0.8, 0.7]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      
      <mesh position={[-4.8, 0, 0]}>
        <boxGeometry args={[1.8, 0.8, 0.7]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      
      {/* Steam particles */}
      <TrainSteam />
    </group>
  );
};

// Steam from train
const TrainSteam = () => {
  const steamRef = useRef<THREE.Points>(null);
  const particleCount = 30;
  
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = 0.8 + Math.random() * 0.5;
      positions[i * 3 + 1] = 1 + Math.random() * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (steamRef.current) {
      const positions = steamRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += 0.02; // Steam rises
        positions[i * 3] += Math.sin(state.clock.elapsedTime + i) * 0.005;
        
        if (positions[i * 3 + 1] > 5) {
          positions[i * 3 + 1] = 1;
          positions[i * 3] = 0.8 + Math.random() * 0.5;
        }
      }
      
      steamRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={steamRef}>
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
        color="#F5F5F5"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Tea leaves floating
const TeaLeaves = () => {
  const leavesRef = useRef<THREE.Group[]>([]);
  
  const leaves = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 30,
        Math.random() * 8 + 1,
        (Math.random() - 0.5) * 20
      ] as [number, number, number],
      scale: Math.random() * 0.3 + 0.1,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      fallSpeed: Math.random() * 0.01 + 0.005
    }));
  }, []);

  useFrame((state) => {
    leavesRef.current.forEach((leaf, i) => {
      if (leaf) {
        leaf.rotation.z += leaves[i].rotationSpeed;
        leaf.position.y -= leaves[i].fallSpeed;
        leaf.position.x += Math.sin(state.clock.elapsedTime + i) * 0.005;
        
        if (leaf.position.y < -5) {
          leaf.position.y = 10;
          leaf.position.x = (Math.random() - 0.5) * 30;
        }
      }
    });
  });

  return (
    <>
      {leaves.map((leaf, i) => (
        <group
          key={i}
          ref={(el) => el && (leavesRef.current[i] = el)}
          position={leaf.position}
          scale={leaf.scale}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1, 2]} />
            <meshStandardMaterial
              color="#228B22"
              transparent
              opacity={0.7}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </>
  );
};

// Mist rising from mountains
const MountainMist = () => {
  const mistRef = useRef<THREE.Points>(null);
  const particleCount = 150;
  
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = Math.random() * 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 25;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (mistRef.current) {
      const positions = mistRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += 0.008; // Rising mist
        positions[i * 3] += Math.sin(state.clock.elapsedTime * 0.3 + i) * 0.01;
        
        if (positions[i * 3 + 1] > 12) {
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
        color="#E0E0E0"
        transparent
        opacity={0.4}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Nine Arch Bridge scene
export const NineArchBridgeScene = () => {
  return (
    <Canvas camera={{ position: [0, 4, 12], fov: 60 }}>
      <Sky sunPosition={[100, 20, 100]} turbidity={10} rayleigh={3} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={0.7} />
      <fog attach="fog" args={['#E0E0E0', 8, 30]} />
      
      <MovingTrain />
      <TeaLeaves />
      <MountainMist />
      
      <Float speed={0.5} rotationIntensity={0.03} floatIntensity={0.05}>
        <Sparkles
          count={25}
          scale={[35, 12, 25]}
          size={1.5}
          speed={0.1}
          color="#90EE90"
        />
      </Float>
      
      {/* Bridge lighting */}
      <group position={[0, 3, -2]}>
        <pointLight color="#FFFF99" intensity={0.3} distance={15} />
      </group>
    </Canvas>
  );
};