import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cloud, Sky, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Floating lotus petals
const LotusPetals = () => {
  const petalsRef = useRef<THREE.Group[]>([]);
  
  const petals = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 25,
        Math.random() * 3 + 1,
        (Math.random() - 0.5) * 20
      ] as [number, number, number],
      scale: Math.random() * 0.4 + 0.2,
      rotationSpeed: (Math.random() - 0.5) * 0.01,
      floatSpeed: Math.random() * 0.008 + 0.003
    }));
  }, []);

  useFrame((state) => {
    petalsRef.current.forEach((petal, i) => {
      if (petal) {
        petal.rotation.z += petals[i].rotationSpeed;
        petal.position.y += Math.sin(state.clock.elapsedTime * petals[i].floatSpeed + i) * 0.01;
        petal.position.x += Math.cos(state.clock.elapsedTime * 0.2 + i) * 0.005;
      }
    });
  });

  return (
    <>
      {petals.map((petal, i) => (
        <group
          key={i}
          ref={(el) => el && (petalsRef.current[i] = el)}
          position={petal.position}
          scale={petal.scale}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.5, 8]} />
            <meshStandardMaterial
              color="#FFB6C1"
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

// Prayer flags fluttering
const PrayerFlags = () => {
  const flagsRef = useRef<THREE.Group[]>([]);
  
  const flags = useMemo(() => {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
    return Array.from({ length: 10 }, (_, i) => ({
      position: [
        -15 + (i / 9) * 30,
        Math.random() * 4 + 5,
        (Math.random() - 0.5) * 15 - 5
      ] as [number, number, number],
      color: colors[i % colors.length],
      waveSpeed: Math.random() * 0.02 + 0.01
    }));
  }, []);

  useFrame((state) => {
    flagsRef.current.forEach((flag, i) => {
      if (flag) {
        const mesh = flag.children[0] as THREE.Mesh;
        if (mesh && mesh.geometry) {
          const positions = mesh.geometry.attributes.position.array as Float32Array;
          for (let j = 0; j < positions.length; j += 3) {
            const x = positions[j];
            positions[j + 2] = Math.sin(state.clock.elapsedTime * flags[i].waveSpeed + x * 2) * 0.2;
          }
          mesh.geometry.attributes.position.needsUpdate = true;
        }
      }
    });
  });

  return (
    <>
      {flags.map((flag, i) => (
        <group
          key={i}
          ref={(el) => el && (flagsRef.current[i] = el)}
          position={flag.position}
        >
          <mesh>
            <planeGeometry args={[2, 1, 10, 5]} />
            <meshStandardMaterial
              color={flag.color}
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

// Incense smoke
const IncenseSmoke = () => {
  const smokeRef = useRef<THREE.Points>(null);
  const particleCount = 100;
  
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 1] = Math.random() * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (smokeRef.current) {
      const positions = smokeRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += 0.02; // Rising smoke
        positions[i * 3] += Math.sin(state.clock.elapsedTime + i * 0.1) * 0.008;
        positions[i * 3 + 2] += Math.cos(state.clock.elapsedTime + i * 0.1) * 0.008;
        
        if (positions[i * 3 + 1] > 15) {
          positions[i * 3 + 1] = 0;
          positions[i * 3] = (Math.random() - 0.5) * 4;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
        }
      }
      
      smokeRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={smokeRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#D3D3D3"
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Kandy Temple scene
export const KandyTempleScene = () => {
  return (
    <Canvas camera={{ position: [0, 3, 10], fov: 60 }}>
      <Sky sunPosition={[100, 20, 100]} turbidity={6} rayleigh={4} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={0.8} color="#FFD700" />
      
      <LotusPetals />
      <PrayerFlags />
      <IncenseSmoke />
      
      <Float speed={0.8} rotationIntensity={0.02} floatIntensity={0.03}>
        <Sparkles
          count={40}
          scale={[25, 10, 25]}
          size={2}
          speed={0.15}
          color="#FFD700"
        />
      </Float>
      
      {/* Temple golden glow */}
      <group position={[0, 2, -3]}>
        <pointLight color="#FFD700" intensity={0.6} distance={18} />
      </group>
      
      {/* Ambient temple lighting */}
      <group position={[-5, 4, 0]}>
        <pointLight color="#FFA500" intensity={0.3} distance={12} />
      </group>
      <group position={[5, 4, 0]}>
        <pointLight color="#FFA500" intensity={0.3} distance={12} />
      </group>
    </Canvas>
  );
};