import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Scene0Key3DProps {
  progress: number;
}

export const Scene0Key3D: React.FC<Scene0Key3DProps> = ({ progress }) => {
  const keyGroupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, targets } = useMemo(() => {
    const count = 420;
    const pos = new Float32Array(count * 3);
    const tgt = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Initial scattered cloud
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.5 + Math.random() * 3.0;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Target key shape: bow (ring) + blade + teeth
      if (i < 180) {
        const a = (i / 180) * Math.PI * 2;
        tgt[i * 3] = -1.2 + Math.cos(a) * 0.55;
        tgt[i * 3 + 1] = Math.sin(a) * 0.55;
        tgt[i * 3 + 2] = (Math.random() - 0.5) * 0.12;
      } else if (i < 340) {
        const t = (i - 180) / 160;
        tgt[i * 3] = -0.65 + t * 2.1;
        tgt[i * 3 + 1] = (Math.random() - 0.5) * 0.14;
        tgt[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
      } else {
        const idx = i - 340;
        const tooth = idx % 3;
        tgt[i * 3] = 0.7 + tooth * 0.3;
        tgt[i * 3 + 1] = -0.15 - Math.random() * 0.32;
        tgt[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
      }
    }
    return { positions: pos, targets: tgt };
  }, []);

  const currentPositions = useMemo(() => new Float32Array(positions), [positions]);

  useFrame((state, delta) => {
    const t = Math.min(1, progress * 1.45);
    const ease = t * t * (3 - 2 * t);

    if (pointsRef.current) {
      const attr = pointsRef.current.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < currentPositions.length; i++) {
        currentPositions[i] = positions[i] + (targets[i] - positions[i]) * ease;
      }
      attr.needsUpdate = true;
    }

    if (keyGroupRef.current) {
      keyGroupRef.current.rotation.y += delta * 0.35;
      keyGroupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.25;
      const unlockScale = 1 + Math.max(0, progress - 0.55) * 2.8;
      ringRef.current.scale.setScalar(unlockScale);
    }

    // Camera fly-in toward the payment network after key assembles
    const flyZ = 5.4 - Math.max(0, progress - 0.5) * 6.5;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, flyZ, 0.08);
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 4]} intensity={2.2} color="#ef4444" />
      <pointLight position={[-3, -2, 3]} intensity={1.4} color="#14b8a6" />

      <group ref={keyGroupRef}>
        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[currentPositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.055}
            color="#f87171"
            transparent
            opacity={0.92}
            sizeAttenuation
          />
        </points>
      </group>

      {/* Payment network ring */}
      <mesh ref={ringRef} position={[0, 0, -1.6]}>
        <torusGeometry args={[1.85, 0.03, 16, 80]} />
        <meshStandardMaterial color="#14b8a6" emissive="#14b8a6" emissiveIntensity={0.65} />
      </mesh>
    </>
  );
};
