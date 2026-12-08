import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function RetroAvatar({
  pointerRef,
  scrollProgressRef,
  levelTwoProgressRef,
  levelThreeProgressRef,
  gameStarted = false,
  levelOneComplete = false,
  reducedMotion = false,
}) {
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const haloRef = useRef(null);
  const coreRef = useRef(null);
  const leftHandRef = useRef(null);
  const rightHandRef = useRef(null);
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);

  const { viewport } = useThree();
  const isCompact = viewport.width < 7.2;

  const basePosition = useMemo(
    () => (isCompact ? [0, 1.05, -0.35] : [2.05, -0.15, 0.1]),
    [isCompact]
  );
  const levelOnePosition = useMemo(
    () => (isCompact ? [0, 1.25, -1.2] : [-2.35, -0.25, -0.4]),
    [isCompact]
  );
  const baseScale = isCompact ? 0.68 : 0.96;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const px = pointerRef?.current?.x ?? 0;
    const py = pointerRef?.current?.y ?? 0;
    const scroll = scrollProgressRef?.current ?? 0;
    const levelTwo = levelTwoProgressRef?.current ?? 0;
    const levelThree = levelThreeProgressRef?.current ?? 0;

    if (rootRef.current) {
      const energized = gameStarted || levelOneComplete;
      const hoverY = reducedMotion ? 0 : Math.sin(t * (energized ? 3.2 : 1.9)) * 0.14;
      const boostY = energized ? 0.2 : 0;

      const l1X = THREE.MathUtils.lerp(basePosition[0], levelOnePosition[0], scroll);
      const l1Y = THREE.MathUtils.lerp(basePosition[1], levelOnePosition[1], scroll);
      const l1Z = THREE.MathUtils.lerp(basePosition[2], levelOnePosition[2], scroll);

      const targetX = THREE.MathUtils.lerp(l1X, 0, levelTwo);
      const targetY = THREE.MathUtils.lerp(l1Y, 0.35, levelTwo) + hoverY + boostY;
      const targetZ = THREE.MathUtils.lerp(l1Z, -4.4, levelTwo);

      const exitFade = 1 - THREE.MathUtils.clamp((levelThree - 0.08) / 0.45, 0, 1);
      const targetScale = Math.max(
        0.001,
        baseScale * THREE.MathUtils.lerp(1, 0.52, levelTwo) * exitFade
      );
      const nextScale = reducedMotion
        ? targetScale
        : THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 4.5, delta);
      rootRef.current.scale.setScalar(nextScale);
      rootRef.current.visible = nextScale > 0.02;

      rootRef.current.position.x = THREE.MathUtils.damp(
        rootRef.current.position.x,
        targetX,
        4.5,
        delta
      );
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        targetY,
        4.5,
        delta
      );
      rootRef.current.position.z = THREE.MathUtils.damp(
        rootRef.current.position.z,
        targetZ,
        4.5,
        delta
      );

      const heroYaw = isCompact ? 0 : -0.32;
      const levelOneYaw = isCompact ? 0 : 0.38;
      const targetBodyRotY =
        THREE.MathUtils.lerp(heroYaw, levelOneYaw, scroll) + (reducedMotion ? 0 : px * 0.22);
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetBodyRotY,
        4,
        delta
      );
    }

    if (headRef.current && !reducedMotion) {
      const targetYaw = THREE.MathUtils.clamp(px * 0.55, -0.5, 0.5);
      const targetPitch = THREE.MathUtils.clamp(-py * 0.35, -0.3, 0.3);
      headRef.current.rotation.y = THREE.MathUtils.damp(
        headRef.current.rotation.y,
        targetYaw,
        6,
        delta
      );
      headRef.current.rotation.x = THREE.MathUtils.damp(
        headRef.current.rotation.x,
        targetPitch,
        6,
        delta
      );
    }

    if (haloRef.current && !reducedMotion) {
      haloRef.current.rotation.z += delta * (gameStarted ? 2.1 : 0.7);
      haloRef.current.rotation.x = Math.PI / 2.25 + Math.sin(t * 1.2) * 0.08;
    }

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y += delta * (gameStarted ? 3.2 : 1.3);
      coreRef.current.rotation.z += delta * 0.8;
    }

    if (leftHandRef.current && rightHandRef.current && !reducedMotion) {
      leftHandRef.current.position.y = -0.18 + Math.sin(t * 2.4 + 0.8) * 0.09;
      rightHandRef.current.position.y = -0.18 + Math.sin(t * 2.4 + 2.6) * 0.09;
    }

    // Periodic arcade visor eye blink
    if (leftEyeRef.current && rightEyeRef.current) {
      const blinkCycle = t % 4.2;
      const eyeScaleY = !reducedMotion && blinkCycle > 4.02 ? 0.14 : 1;
      leftEyeRef.current.scale.y = THREE.MathUtils.damp(leftEyeRef.current.scale.y, eyeScaleY, 22, delta);
      rightEyeRef.current.scale.y = THREE.MathUtils.damp(rightEyeRef.current.scale.y, eyeScaleY, 22, delta);
    }
  });

  const emissiveBoost = gameStarted ? 2.4 : 1.5;

  return (
    <group ref={rootRef} position={basePosition} scale={baseScale}>
      {/* Head / Retro Cyber Helmet */}
      <group ref={headRef} position={[0, 0.82, 0]}>
        {/* Outer voxel helmet */}
        <mesh>
          <boxGeometry args={[1.08, 0.94, 0.98]} />
          <meshStandardMaterial color="#15102b" roughness={0.35} metalness={0.65} />
        </mesh>

        {/* Top crown trim */}
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[0.92, 0.1, 0.82]} />
          <meshStandardMaterial
            color="#9d4edd"
            emissive="#9d4edd"
            emissiveIntensity={0.65}
            roughness={0.3}
            metalness={0.5}
          />
        </mesh>

        {/* Neon pink visor bezel */}
        <mesh position={[0, 0.02, 0.47]}>
          <boxGeometry args={[0.92, 0.58, 0.09]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={emissiveBoost * 0.8}
            toneMapped={false}
          />
        </mesh>

        {/* Dark glass visor screen */}
        <mesh position={[0, 0.02, 0.51]}>
          <boxGeometry args={[0.82, 0.46, 0.04]} />
          <meshStandardMaterial color="#050508" roughness={0.12} metalness={0.9} />
        </mesh>

        {/* Glowing electric-green pixel eyes */}
        <mesh ref={leftEyeRef} position={[-0.2, 0.06, 0.545]}>
          <boxGeometry args={[0.16, 0.18, 0.02]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={emissiveBoost * 1.2}
            toneMapped={false}
          />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.2, 0.06, 0.545]}>
          <boxGeometry args={[0.16, 0.18, 0.02]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={emissiveBoost * 1.2}
            toneMapped={false}
          />
        </mesh>

        {/* Tiny pixel voice / AI status bar */}
        <mesh position={[0, -0.12, 0.545]}>
          <boxGeometry args={[gameStarted ? 0.28 : 0.16, 0.05, 0.02]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={emissiveBoost}
            toneMapped={false}
          />
        </mesh>

        {/* Cyber arcade headphones (left & right) */}
        <group position={[-0.6, 0.02, 0]}>
          <mesh>
            <boxGeometry args={[0.16, 0.46, 0.42]} />
            <meshStandardMaterial color="#241547" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[-0.09, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.13, 0.03, 6, 16]} />
            <meshStandardMaterial
              color="#ff2a85"
              emissive="#ff2a85"
              emissiveIntensity={emissiveBoost}
              toneMapped={false}
            />
          </mesh>
        </group>

        <group position={[0.6, 0.02, 0]}>
          <mesh>
            <boxGeometry args={[0.16, 0.46, 0.42]} />
            <meshStandardMaterial color="#241547" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[0.09, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.13, 0.03, 6, 16]} />
            <meshStandardMaterial
              color="#ff2a85"
              emissive="#ff2a85"
              emissiveIntensity={emissiveBoost}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Twin cyber antennas */}
        <group position={[-0.3, 0.66, -0.08]} rotation={[0, 0, 0.18]}>
          <mesh>
            <boxGeometry args={[0.06, 0.28, 0.06]} />
            <meshStandardMaterial color="#9d4edd" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.19, 0]}>
            <boxGeometry args={[0.12, 0.12, 0.12]} />
            <meshStandardMaterial
              color="#39ff14"
              emissive="#39ff14"
              emissiveIntensity={emissiveBoost * 1.1}
              toneMapped={false}
            />
          </mesh>
        </group>

        <group position={[0.3, 0.66, -0.08]} rotation={[0, 0, -0.18]}>
          <mesh>
            <boxGeometry args={[0.06, 0.28, 0.06]} />
            <meshStandardMaterial color="#9d4edd" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.19, 0]}>
            <boxGeometry args={[0.12, 0.12, 0.12]} />
            <meshStandardMaterial
              color="#39ff14"
              emissive="#39ff14"
              emissiveIntensity={emissiveBoost * 1.1}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>

      {/* Neck connector */}
      <mesh position={[0, 0.26, 0]}>
        <boxGeometry args={[0.34, 0.18, 0.34]} />
        <meshStandardMaterial color="#2a1b4e" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Armored Cyber Torso */}
      <group position={[0, -0.28, 0]}>
        <mesh>
          <boxGeometry args={[0.92, 0.92, 0.62]} />
          <meshStandardMaterial color="#130f26" roughness={0.38} metalness={0.62} />
        </mesh>

        {/* Shoulder pauldrons */}
        <mesh position={[-0.6, 0.28, 0]}>
          <boxGeometry args={[0.28, 0.32, 0.56]} />
          <meshStandardMaterial color="#241547" roughness={0.32} metalness={0.68} />
        </mesh>
        <mesh position={[0.6, 0.28, 0]}>
          <boxGeometry args={[0.28, 0.32, 0.56]} />
          <meshStandardMaterial color="#241547" roughness={0.32} metalness={0.68} />
        </mesh>

        {/* Neon collar accent */}
        <mesh position={[0, 0.44, 0.32]}>
          <boxGeometry args={[0.66, 0.08, 0.05]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={emissiveBoost * 0.9}
            toneMapped={false}
          />
        </mesh>

        {/* Chest AI Neural Core */}
        <mesh position={[0, 0.05, 0.32]}>
          <boxGeometry args={[0.38, 0.38, 0.05]} />
          <meshStandardMaterial color="#090714" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh ref={coreRef} position={[0, 0.05, 0.38]}>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={emissiveBoost * 1.1}
            wireframe={false}
            toneMapped={false}
          />
        </mesh>

        {/* Floating articulated cyber gauntlets */}
        <group ref={leftHandRef} position={[-0.86, -0.18, 0.14]}>
          <mesh>
            <boxGeometry args={[0.24, 0.34, 0.28]} />
            <meshStandardMaterial color="#1d133a" metalness={0.65} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.18, 0]}>
            <boxGeometry args={[0.14, 0.08, 0.14]} />
            <meshStandardMaterial
              color="#39ff14"
              emissive="#39ff14"
              emissiveIntensity={emissiveBoost}
              toneMapped={false}
            />
          </mesh>
        </group>

        <group ref={rightHandRef} position={[0.86, -0.18, 0.14]}>
          <mesh>
            <boxGeometry args={[0.24, 0.34, 0.28]} />
            <meshStandardMaterial color="#1d133a" metalness={0.65} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.18, 0]}>
            <boxGeometry args={[0.14, 0.08, 0.14]} />
            <meshStandardMaterial
              color="#ff2a85"
              emissive="#ff2a85"
              emissiveIntensity={emissiveBoost}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>

      {/* Orbiting Holographic Data Ring */}
      <group ref={haloRef} position={[0, 0.12, -0.1]} rotation={[Math.PI / 2.25, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.38, 0.025, 6, 36]} />
          <meshStandardMaterial
            color="#9d4edd"
            emissive="#9d4edd"
            emissiveIntensity={emissiveBoost}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[1.38, 0, 0]}>
          <boxGeometry args={[0.11, 0.11, 0.11]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={emissiveBoost * 1.2}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[-1.38, 0, 0]}>
          <boxGeometry args={[0.11, 0.11, 0.11]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={emissiveBoost * 1.2}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Hover Energy Pedestal */}
      <group position={[0, -1.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.78, 0.032, 6, 6]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={emissiveBoost}
            toneMapped={false}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[0.48, 0.022, 6, 6]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={emissiveBoost * 0.9}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}
