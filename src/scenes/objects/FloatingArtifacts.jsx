import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function RetroGamepad({ position, scale = 1, reducedMotion }) {
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.45;
    groupRef.current.rotation.z = Math.sin(groupRef.current.rotation.y) * 0.14;
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.8} rotationIntensity={reducedMotion ? 0 : 0.4} floatIntensity={reducedMotion ? 0 : 0.7}>
      <group ref={groupRef} position={position} scale={scale} rotation={[0.25, 0.4, -0.12]}>
        {/* Main controller chassis */}
        <mesh>
          <boxGeometry args={[1.25, 0.56, 0.24]} />
          <meshStandardMaterial color="#181230" roughness={0.35} metalness={0.6} />
        </mesh>
        {/* Outer purple trim */}
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[1.31, 0.62, 0.14]} />
          <meshStandardMaterial
            color="#9d4edd"
            emissive="#9d4edd"
            emissiveIntensity={0.85}
            toneMapped={false}
          />
        </mesh>
        {/* Electric-green D-Pad */}
        <mesh position={[-0.36, 0, 0.14]}>
          <boxGeometry args={[0.24, 0.08, 0.06]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[-0.36, 0, 0.14]}>
          <boxGeometry args={[0.08, 0.24, 0.06]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
        {/* Neon-pink A / B buttons */}
        <mesh position={[0.28, -0.05, 0.14]}>
          <boxGeometry args={[0.11, 0.11, 0.06]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0.45, 0.06, 0.14]}>
          <boxGeometry args={[0.11, 0.11, 0.06]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

function NeuralCoreArtifact({ position, scale = 1, gameStarted, reducedMotion }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    const mult = gameStarted ? 2.4 : 1;
    if (outerRef.current) {
      outerRef.current.rotation.x += delta * 0.35 * mult;
      outerRef.current.rotation.y += delta * 0.55 * mult;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.8 * mult;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 2.1} floatIntensity={reducedMotion ? 0 : 0.85}>
      <group position={position} scale={scale}>
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[0.56, 0]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={gameStarted ? 2.2 : 1.4}
            wireframe
            toneMapped={false}
          />
        </mesh>
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={gameStarted ? 2.4 : 1.5}
            roughness={0.2}
            metalness={0.8}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

function CyberCartridge({ position, scale = 1, reducedMotion }) {
  const ref = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion || !ref.current) return;
    ref.current.rotation.y -= delta * 0.38;
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={reducedMotion ? 0 : 0.65}>
      <group ref={ref} position={position} scale={scale} rotation={[-0.2, 0.5, 0.18]}>
        <mesh>
          <boxGeometry args={[0.74, 0.88, 0.16]} />
          <meshStandardMaterial color="#1d143a" roughness={0.35} metalness={0.55} />
        </mesh>
        {/* Label artwork block */}
        <mesh position={[0, 0.08, 0.09]}>
          <boxGeometry args={[0.56, 0.44, 0.02]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={1.25}
            toneMapped={false}
          />
        </mesh>
        {/* Electric-green connector pins */}
        <mesh position={[0, -0.34, 0.08]}>
          <boxGeometry args={[0.48, 0.1, 0.03]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={1.35}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

function PixelGem({ position, color, scale = 1, reducedMotion }) {
  const ref = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion || !ref.current) return;
    ref.current.rotation.y += delta * 1.1;
    ref.current.rotation.x += delta * 0.45;
  });

  return (
    <Float speed={reducedMotion ? 0 : 2.3} floatIntensity={reducedMotion ? 0 : 0.9}>
      <mesh ref={ref} position={position} scale={scale}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.8}
          toneMapped={false}
        />
      </mesh>
    </Float>
  );
}

export function FloatingArtifacts({
  scrollProgressRef,
  gameStarted = false,
  reducedMotion = false,
}) {
  const rootRef = useRef(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 7.2;

  useFrame((_, delta) => {
    if (!rootRef.current) return;
    const scroll = scrollProgressRef?.current ?? 0;
    const fadeOut = 1 - THREE.MathUtils.clamp((scroll - 0.14) / 0.52, 0, 1);
    const targetScale = Math.max(0.001, fadeOut);
    const nextScale = reducedMotion
      ? targetScale
      : THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 5.2, delta);
    rootRef.current.scale.setScalar(nextScale);
    rootRef.current.visible = nextScale > 0.02;
  });

  return (
    <group ref={rootRef}>
      <RetroGamepad
        position={isCompact ? [-1.65, 2.05, -1.6] : [-3.35, 1.55, -1.35]}
        scale={isCompact ? 0.56 : 0.78}
        reducedMotion={reducedMotion}
      />
      <NeuralCoreArtifact
        position={isCompact ? [1.65, 2.15, -1.7] : [3.85, 1.8, -1.65]}
        scale={isCompact ? 0.62 : 0.85}
        gameStarted={gameStarted}
        reducedMotion={reducedMotion}
      />
      <CyberCartridge
        position={isCompact ? [-1.55, -1.6, -1.4] : [-3.55, -1.35, -1.05]}
        scale={isCompact ? 0.58 : 0.8}
        reducedMotion={reducedMotion}
      />
      <PixelGem
        position={isCompact ? [1.55, -1.45, -1.4] : [3.7, -1.3, -1.1]}
        color="#ff2a85"
        scale={isCompact ? 0.72 : 0.95}
        reducedMotion={reducedMotion}
      />
      <PixelGem
        position={isCompact ? [0.1, 2.6, -2.5] : [-0.35, 2.15, -2.4]}
        color="#39ff14"
        scale={isCompact ? 0.65 : 0.85}
        reducedMotion={reducedMotion}
      />
      <PixelGem
        position={isCompact ? [-0.9, 0.35, -3.2] : [0.35, -1.6, -2.5]}
        color="#9d4edd"
        scale={0.75}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
