import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import { ACHIEVEMENTS } from '@constants/experience';

function TrophyCupGeometry({ color, emissiveIntensity, unlocked }) {
  return (
    <group>
      {/* Stepped arcade pedestal */}
      <mesh position={[0, -0.58, 0]}>
        <boxGeometry args={[0.72, 0.14, 0.72]} />
        <meshStandardMaterial color="#181230" roughness={0.32} metalness={0.7} />
      </mesh>
      <mesh position={[0, -0.44, 0]}>
        <boxGeometry args={[0.48, 0.12, 0.48]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity * 0.7}
          toneMapped={false}
        />
      </mesh>
      {/* Stem */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.1, 0.14, 0.34, 6]} />
        <meshStandardMaterial color="#25194a" roughness={0.28} metalness={0.75} />
      </mesh>
      {/* Faceted Trophy Chalice */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.38, 0.18, 0.52, 6]} />
        <meshStandardMaterial
          color={unlocked ? color : '#2b204d'}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          roughness={0.2}
          metalness={0.8}
          wireframe={!unlocked}
          toneMapped={false}
        />
      </mesh>
      {/* Twin Arcade Cup Handles */}
      <mesh position={[-0.36, 0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.16, 0.035, 6, 12, Math.PI]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0.36, 0.18, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.16, 0.035, 6, 12, Math.PI]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
        />
      </mesh>
      {/* Floating Star Crown */}
      <mesh position={[0, 0.62, 0]}>
        <octahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial
          color="#39ff14"
          emissive="#39ff14"
          emissiveIntensity={unlocked ? 2.4 : 0.7}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function PrismMedalGeometry({ color, emissiveIntensity, unlocked }) {
  return (
    <group>
      {/* Hex Medallion Backing */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.52, 0.52, 0.12, 6]} />
        <meshStandardMaterial
          color="#171130"
          roughness={0.28}
          metalness={0.75}
          wireframe={!unlocked}
        />
      </mesh>
      {/* Glowing Outer Hex Ring */}
      <mesh>
        <torusGeometry args={[0.56, 0.045, 6, 6]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
        />
      </mesh>
      {/* Central Data Crystal */}
      <mesh position={[0, 0, 0.08]}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial
          color={unlocked ? color : '#5a189a'}
          emissive={color}
          emissiveIntensity={emissiveIntensity * 1.15}
          toneMapped={false}
        />
      </mesh>
      {/* Top Ribbon Mount */}
      <mesh position={[0, 0.64, 0]}>
        <boxGeometry args={[0.34, 0.12, 0.12]} />
        <meshStandardMaterial
          color="#ff2a85"
          emissive="#ff2a85"
          emissiveIntensity={unlocked ? 1.8 : 0.6}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function HexCrestGeometry({ color, emissiveIntensity, unlocked }) {
  return (
    <group>
      {/* Inner Faceted Crest Core */}
      <mesh>
        <dodecahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color={unlocked ? color : '#20163d'}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          roughness={0.22}
          metalness={0.75}
          wireframe={!unlocked}
          toneMapped={false}
        />
      </mesh>
      {/* Outer Tilted Neon Rings */}
      <mesh rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[0.6, 0.032, 6, 6]} />
        <meshStandardMaterial
          color="#ff2a85"
          emissive="#ff2a85"
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 3, -0.3, 0]}>
        <torusGeometry args={[0.52, 0.028, 6, 6]} />
        <meshStandardMaterial
          color="#39ff14"
          emissive="#39ff14"
          emissiveIntensity={unlocked ? 2.1 : 0.65}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function AchievementTrophy3D({
  achievement,
  position,
  scale,
  isHovered,
  isUnlocked,
  reducedMotion,
  onHover,
  onUnlock,
}) {
  const groupRef = useRef(null);
  const spinRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      const targetScale = scale * (isHovered ? 1.18 : isUnlocked ? 1.08 : 0.94);
      const nextScale = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 7, delta);
      groupRef.current.scale.setScalar(nextScale);

      const targetY = position[1] + (isUnlocked ? 0.2 : 0) + (isHovered ? 0.14 : 0);
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        targetY,
        6,
        delta
      );
    }

    if (spinRef.current && !reducedMotion) {
      const speed = isHovered ? 1.8 : isUnlocked ? 0.95 : 0.35;
      spinRef.current.rotation.y += delta * speed;
    }

    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z -= delta * (isUnlocked ? 1.4 : 0.45);
    }
  });

  const emissiveIntensity = isHovered ? 2.5 : isUnlocked ? 1.9 : 0.55;

  return (
    <Float
      speed={reducedMotion ? 0 : isUnlocked ? 2.1 : 1.3}
      rotationIntensity={reducedMotion ? 0 : 0.1}
      floatIntensity={reducedMotion ? 0 : 0.3}
    >
      <group
        ref={groupRef}
        position={position}
        scale={scale}
        onPointerOver={(event) => {
          event.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHover?.(achievement.id);
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          document.body.style.cursor = 'auto';
          onHover?.(null);
        }}
        onClick={(event) => {
          event.stopPropagation();
          onUnlock?.(achievement.id);
        }}
      >
        {/* Rotating Trophy / Badge Sculpture */}
        <group ref={spinRef}>
          {achievement.trophyType === 'trophy-cup' && (
            <TrophyCupGeometry
              color={achievement.color}
              emissiveIntensity={emissiveIntensity}
              unlocked={isUnlocked}
            />
          )}
          {achievement.trophyType === 'prism-medal' && (
            <PrismMedalGeometry
              color={achievement.color}
              emissiveIntensity={emissiveIntensity}
              unlocked={isUnlocked}
            />
          )}
          {achievement.trophyType === 'hex-crest' && (
            <HexCrestGeometry
              color={achievement.color}
              emissiveIntensity={emissiveIntensity}
              unlocked={isUnlocked}
            />
          )}
        </group>

        {/* Glowing Base Unlock Halo Ring */}
        <mesh ref={ringRef} position={[0, -0.82, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.72, 0.028, 6, 6]} />
          <meshStandardMaterial
            color={isUnlocked ? '#39ff14' : achievement.color}
            emissive={isUnlocked ? '#39ff14' : achievement.color}
            emissiveIntensity={isUnlocked ? 2.1 : 0.65}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function AchievementsVault3D({
  levelFourProgressRef,
  finalLevelProgressRef,
  hoveredAchievementId = null,
  unlockedAchievementIds,
  levelFourComplete = false,
  reducedMotion = false,
  onHoverAchievement,
  onUnlockAchievement,
}) {
  const rootRef = useRef(null);
  const pulseRef = useRef(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 7.2;

  const trophyPositions = useMemo(
    () => ACHIEVEMENTS.map((a) => (isCompact ? a.compactPosition : a.position)),
    [isCompact]
  );

  const railPoints = useMemo(
    () => trophyPositions.map(([x, y, z]) => [x, y - 0.85, z]),
    [trophyPositions]
  );

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const progress = levelFourProgressRef?.current ?? 0;
    const finalProgress = finalLevelProgressRef?.current ?? 0;
    const enterReveal = THREE.MathUtils.clamp((progress - 0.12) / 0.58, 0, 1);
    const exitFade = 1 - THREE.MathUtils.clamp((finalProgress - 0.08) / 0.45, 0, 1);
    const reveal = enterReveal * exitFade;

    const targetScale = Math.max(0.001, reveal);
    const nextScale = reducedMotion
      ? targetScale
      : THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 5.2, delta);
    rootRef.current.scale.setScalar(nextScale);
    rootRef.current.visible = nextScale > 0.02;

    const targetY = THREE.MathUtils.lerp(-2.5, 0.22, reveal);
    rootRef.current.position.y = reducedMotion
      ? targetY
      : THREE.MathUtils.damp(rootRef.current.position.y, targetY, 4.5, delta);

    if (pulseRef.current && !reducedMotion) {
      const t = (state.clock.elapsedTime * (levelFourComplete ? 0.7 : 0.36)) % 1;
      const start = railPoints[0];
      const end = railPoints[railPoints.length - 1];
      pulseRef.current.position.set(
        THREE.MathUtils.lerp(start[0], end[0], t),
        THREE.MathUtils.lerp(start[1], end[1], t),
        THREE.MathUtils.lerp(start[2], end[2], t)
      );
    }
  });

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <group ref={rootRef} scale={0.001} visible={false}>
      {/* Glowing Vault Bridge Linking the 3 Trophies */}
      <Line
        points={railPoints}
        color={levelFourComplete ? '#39ff14' : '#9d4edd'}
        lineWidth={1.6}
        transparent
        opacity={0.72}
      />
      <mesh ref={pulseRef} position={railPoints[0]}>
        <boxGeometry args={[0.1, 0.1, 0.1]} />
        <meshBasicMaterial color="#39ff14" toneMapped={false} />
      </mesh>

      {/* 3 Animated 3D Achievement Trophies */}
      {ACHIEVEMENTS.map((achievement, idx) => (
        <AchievementTrophy3D
          key={achievement.id}
          achievement={achievement}
          position={trophyPositions[idx]}
          scale={isCompact ? 0.78 : 1.05}
          isHovered={hoveredAchievementId === achievement.id}
          isUnlocked={Boolean(unlockedAchievementIds?.has(achievement.id))}
          reducedMotion={reducedMotion}
          onHover={onHoverAchievement}
          onUnlock={onUnlockAchievement}
        />
      ))}
    </group>
  );
}
