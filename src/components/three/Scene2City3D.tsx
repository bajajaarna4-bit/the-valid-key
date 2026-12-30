import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Scene2City3DProps {
  activeDoorIndex: number;
}

const TOWER_POSITIONS: Array<[number, number, number]> = [
  [-3.2, 0, -1.2],
  [-2.1, 0, -0.4],
  [-1.0, 0, -1.5],
  [0.1, 0, -0.3],
  [1.2, 0, -1.4],
  [2.3, 0, -0.5],
  [3.4, 0, -1.0],
];

export const Scene2City3D: React.FC<Scene2City3DProps> = ({ activeDoorIndex }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
    }
    const targetX = (activeDoorIndex - 3) * 0.65;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.lookAt(targetX * 0.6, 0.4, -0.8);
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 5, 4]} intensity={1.8} color="#94a3b8" />
      <gridHelper args={[16, 24, '#1e293b', '#0f172a']} position={[0, -1.2, 0]} />

      <group ref={groupRef}>
        {TOWER_POSITIONS.map((pos, idx) => {
          const isExtra = idx === 6;
          const isOpen = idx <= activeDoorIndex;
          const isCurrent = idx === activeDoorIndex;
          const color = isExtra ? '#f59e0b' : '#ef4444';

          return (
            <group key={idx} position={pos}>
              {/* Server tower */}
              <mesh position={[0, 0.2, 0]}>
                <boxGeometry args={[0.75, 2.8, 0.75]} />
                <meshStandardMaterial
                  color="#0f172a"
                  metalness={0.6}
                  roughness={0.3}
                  emissive={isOpen ? color : '#000000'}
                  emissiveIntensity={isCurrent ? 0.35 : isOpen ? 0.14 : 0}
                />
              </mesh>
              {/* Door frame */}
              <mesh
                position={[isOpen ? -0.22 : 0, -0.45, 0.4]}
                rotation={[0, isOpen ? -0.9 : 0, 0]}
              >
                <boxGeometry args={[0.38, 0.9, 0.04]} />
                <meshStandardMaterial
                  color={isOpen ? color : '#334155'}
                  emissive={isOpen ? color : '#000000'}
                  emissiveIntensity={isOpen ? 0.8 : 0}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
};
