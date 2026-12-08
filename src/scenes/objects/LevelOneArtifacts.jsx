import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function NeuralCluster({ position, scale = 1, reducedMotion, completed }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += delta * (completed ? 0.95 : 0.45);
    groupRef.current.rotation.x += delta * 0.22;
  });

  const glow = completed ? 2.2 : 1.45;

  return (
    <Float speed={reducedMotion ? 0 : 1.9} floatIntensity={reducedMotion ? 0 : 0.7}>
      <group ref={groupRef} position={position} scale={scale}>
        {/* Central AI node */}
        <mesh>
          <octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={glow}
            toneMapped={false}
          />
        </mesh>

        {/* Orbiting synaptic nodes + struts */}
        {[
          [0.62, 0.24, 0],
          [-0.62, -0.22, 0.14],
          [0, 0.56, -0.35],
          [0.12, -0.58, 0.32],
        ].map((pos, idx) => (
          <group key={idx}>
            <mesh position={pos}>
              <boxGeometry args={[0.14, 0.14, 0.14]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#39ff14' : '#9d4edd'}
                emissive={idx % 2 === 0 ? '#39ff14' : '#9d4edd'}
                emissiveIntensity={glow}
                toneMapped={false}
              />
            </mesh>
            <mesh position={[pos[0] * 0.5, pos[1] * 0.5, pos[2] * 0.5]}>
              <boxGeometry args={[0.04, 0.04, 0.55]} />
              <meshStandardMaterial
                color="#9d4edd"
                emissive="#9d4edd"
                emissiveIntensity={0.85}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  );
}

function FullStackPlates({ position, scale = 1, reducedMotion }) {
  const ref = useRef(null);

  useFrame((state, delta) => {
    if (reducedMotion || !ref.current) return;
    ref.current.rotation.y -= delta * 0.5;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.8) * 0.12;
  });

  return (
    <group ref={ref} position={position} scale={scale} rotation={[0.35, 0.4, 0.12]}>
      {[
        { y: 0.24, color: '#ff2a85' },
        { y: 0, color: '#9d4edd' },
        { y: -0.24, color: '#39ff14' },
      ].map(({ y, color }) => (
        <mesh key={color} position={[0, y, 0]}>
          <boxGeometry args={[0.72, 0.08, 0.72]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.25}
            roughness={0.25}
            metalness={0.65}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function AlgorithmPrism({ position, scale = 1, reducedMotion, completed }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const mult = completed ? 2 : 1;
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.65 * mult;
      outerRef.current.rotation.z += delta * 0.3 * mult;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x -= delta * 0.9 * mult;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 2.2} floatIntensity={reducedMotion ? 0 : 0.75}>
      <group position={position} scale={scale}>
        <mesh ref={outerRef}>
          <dodecahedronGeometry args={[0.48, 0]} />
          <meshStandardMaterial
            color="#9d4edd"
            emissive="#9d4edd"
            emissiveIntensity={completed ? 2.1 : 1.35}
            wireframe
            toneMapped={false}
          />
        </mesh>
        <mesh ref={innerRef}>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={completed ? 2.2 : 1.45}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function LevelOneArtifacts({
  scrollProgressRef,
  levelTwoProgressRef,
  levelOneComplete = false,
  reducedMotion = false,
}) {
  const groupRef = useRef(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 7.2;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const progress = scrollProgressRef?.current ?? 0;
    const levelTwo = levelTwoProgressRef?.current ?? 0;
    const enterReveal = THREE.MathUtils.clamp((progress - 0.2) / 0.55, 0, 1);
    const exitFade = 1 - THREE.MathUtils.clamp((levelTwo - 0.1) / 0.45, 0, 1);
    const reveal = enterReveal * exitFade;

    const targetScale = Math.max(0.001, reveal);
    const currentScale = reducedMotion
      ? targetScale
      : THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 5, delta);
    groupRef.current.scale.setScalar(currentScale);
    groupRef.current.visible = currentScale > 0.02;

    const targetY = THREE.MathUtils.lerp(-2.2, 0, reveal);
    groupRef.current.position.y = reducedMotion
      ? targetY
      : THREE.MathUtils.damp(groupRef.current.position.y, targetY, 4.5, delta);
  });

  return (
    <group ref={groupRef} scale={0.001} visible={false}>
      <NeuralCluster
        position={isCompact ? [1.6, 1.5, -1.8] : [3.55, 1.35, -1.55]}
        scale={isCompact ? 0.58 : 0.85}
        reducedMotion={reducedMotion}
        completed={levelOneComplete}
      />
      <FullStackPlates
        position={isCompact ? [-1.55, 1.45, -1.9] : [-3.7, 1.55, -1.7]}
        scale={isCompact ? 0.55 : 0.78}
        reducedMotion={reducedMotion}
      />
      <AlgorithmPrism
        position={isCompact ? [1.45, -1.55, -1.6] : [3.4, -1.45, -1.25]}
        scale={isCompact ? 0.6 : 0.82}
        reducedMotion={reducedMotion}
        completed={levelOneComplete}
      />
    </group>
  );
}
