import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import { CATEGORY_CONNECTIONS, SKILL_CATEGORIES } from '@constants/skills';

function createHoloCardTexture(skillName, categoryCode, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep holographic obsidian background
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#16112e');
    grad.addColorStop(1, '#070610');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle horizontal holographic scanlines
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    for (let y = 0; y < 256; y += 8) {
      ctx.fillRect(0, y, 512, 2);
    }

    // Outer neon border + inner frame
    ctx.strokeStyle = color;
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, 492, 236);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, 464, 208);

    // Top-left pixel status indicator
    ctx.fillStyle = color;
    ctx.fillRect(38, 42, 16, 16);

    // Category code tag
    ctx.fillStyle = color;
    ctx.font = 'bold 24px "Courier New", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(categoryCode, 68, 51);

    // Skill title centered with crisp neon glow
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#ffffff';
    const fontSize = skillName.length > 13 ? 34 : skillName.length > 9 ? 40 : 48;
    ctx.font = `bold ${fontSize}px "Courier New", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(skillName.toUpperCase(), 256, 140);
    ctx.restore();

    // Bottom arcade progress accent bar
    ctx.fillStyle = 'rgba(157, 78, 221, 0.35)';
    ctx.fillRect(38, 196, 436, 12);
    ctx.fillStyle = color;
    ctx.fillRect(38, 196, 290, 12);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function HolographicSkillCard({
  skill,
  categoryCode,
  color,
  position,
  isHighlighted,
  isSelected,
  isDimmed,
  reducedMotion,
  onHover,
  onSelect,
}) {
  const cardRef = useRef(null);
  const texture = useMemo(
    () => createHoloCardTexture(skill.name, categoryCode, color),
    [skill.name, categoryCode, color]
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame((state, delta) => {
    if (!cardRef.current) return;
    const t = state.clock.elapsedTime;
    const targetScale = isSelected ? 1.24 : isHighlighted ? 1.18 : isDimmed ? 0.78 : 1;
    const nextScale = THREE.MathUtils.damp(cardRef.current.scale.x, targetScale, 8, delta);
    cardRef.current.scale.setScalar(nextScale);

    if (!reducedMotion) {
      const tiltY = Math.sin(t * 1.1 + position[0] * 1.7) * 0.14;
      const tiltX = Math.cos(t * 0.9 + position[1] * 1.5) * 0.08;
      cardRef.current.rotation.y = THREE.MathUtils.damp(
        cardRef.current.rotation.y,
        isHighlighted || isSelected ? 0 : tiltY,
        6,
        delta
      );
      cardRef.current.rotation.x = THREE.MathUtils.damp(
        cardRef.current.rotation.x,
        isHighlighted || isSelected ? 0 : tiltX,
        6,
        delta
      );
    }
  });

  const frameEmissive = isSelected ? 2.8 : isHighlighted ? 2.3 : isDimmed ? 0.45 : 1.15;

  return (
    <Float
      speed={reducedMotion ? 0 : 1.7}
      rotationIntensity={reducedMotion ? 0 : 0.12}
      floatIntensity={reducedMotion ? 0 : 0.35}
    >
      <group
        ref={cardRef}
        position={position}
        onPointerOver={(event) => {
          event.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHover?.(skill.id);
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          document.body.style.cursor = 'auto';
          onHover?.(null);
        }}
        onClick={(event) => {
          event.stopPropagation();
          onSelect?.(skill.id);
        }}
      >
        {/* Glowing 3D Holographic Frame Backing */}
        <mesh>
          <boxGeometry args={[1.08, 0.54, 0.045]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={frameEmissive}
            roughness={0.25}
            metalness={0.65}
            transparent
            opacity={isDimmed ? 0.42 : 0.92}
            toneMapped={false}
          />
        </mesh>

        {/* Front Holographic Card Face */}
        <mesh position={[0, 0, 0.026]}>
          <planeGeometry args={[1.02, 0.48]} />
          <meshBasicMaterial
            map={texture}
            transparent
            opacity={isDimmed ? 0.45 : 0.96}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

function CategoryPulsePacket({ start, end, color, phase, reducedMotion }) {
  const meshRef = useRef(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const progress = reducedMotion ? 0.5 : (state.clock.elapsedTime * 0.38 + phase) % 1;
    meshRef.current.position.set(
      THREE.MathUtils.lerp(start[0], end[0], progress),
      THREE.MathUtils.lerp(start[1], end[1], progress),
      THREE.MathUtils.lerp(start[2], end[2], progress)
    );
  });

  return (
    <mesh ref={meshRef} position={start}>
      <boxGeometry args={[0.085, 0.085, 0.085]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

export function SkillsUniverse3D({
  levelTwoProgressRef,
  levelThreeProgressRef,
  activeCategory = 'all',
  hoveredSkillId = null,
  selectedSkillId = null,
  levelTwoComplete = false,
  reducedMotion = false,
  onHoverSkill,
  onSelectSkill,
}) {
  const rootRef = useRef(null);
  const coreRef = useRef(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 7.2;

  const hubMap = useMemo(() => {
    const map = {};
    SKILL_CATEGORIES.forEach((cat) => {
      map[cat.id] = isCompact ? cat.compactHubPosition : cat.hubPosition;
    });
    return map;
  }, [isCompact]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const progress = levelTwoProgressRef?.current ?? 0;
    const levelThree = levelThreeProgressRef?.current ?? 0;
    const enterReveal = THREE.MathUtils.clamp((progress - 0.12) / 0.58, 0, 1);
    const exitFade = 1 - THREE.MathUtils.clamp((levelThree - 0.08) / 0.45, 0, 1);
    const reveal = enterReveal * exitFade;

    const targetScale = Math.max(0.001, reveal);
    const nextScale = reducedMotion
      ? targetScale
      : THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 5.2, delta);
    rootRef.current.scale.setScalar(nextScale);
    rootRef.current.visible = nextScale > 0.02;

    const targetY = THREE.MathUtils.lerp(-2.4, 0.35, reveal);
    rootRef.current.position.y = reducedMotion
      ? targetY
      : THREE.MathUtils.damp(rootRef.current.position.y, targetY, 4.5, delta);

    if (coreRef.current && !reducedMotion) {
      const speed = levelTwoComplete ? 1.8 : 0.7;
      coreRef.current.rotation.y += delta * speed;
      coreRef.current.rotation.x += delta * speed * 0.5;
    }
  });

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  const cardOffsetScale = isCompact ? 0.62 : 1;

  return (
    <group ref={rootRef} scale={0.001} visible={false}>
      {/* Central Holographic Universe Core */}
      <group ref={coreRef} position={[0, 0, -0.95]}>
        <mesh>
          <icosahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#9d4edd"
            emissive="#9d4edd"
            emissiveIntensity={levelTwoComplete ? 2.5 : 1.5}
            wireframe
            toneMapped={false}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color={levelTwoComplete ? '#39ff14' : '#ff2a85'}
            emissive={levelTwoComplete ? '#39ff14' : '#ff2a85'}
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Animated Connecting Lines Between Skill Categories */}
      {CATEGORY_CONNECTIONS.map(([fromId, toId], idx) => {
        const start = hubMap[fromId];
        const end = hubMap[toId];
        const isActiveLink =
          activeCategory === 'all' || activeCategory === fromId || activeCategory === toId;
        const lineColor = idx % 3 === 0 ? '#ff2a85' : idx % 3 === 1 ? '#39ff14' : '#9d4edd';

        return (
          <group key={`${fromId}-${toId}`}>
            <Line
              points={[start, end]}
              color={lineColor}
              lineWidth={isActiveLink ? 1.6 : 0.7}
              transparent
              opacity={isActiveLink ? 0.65 : 0.2}
            />
            {isActiveLink && (
              <CategoryPulsePacket
                start={start}
                end={end}
                color={lineColor}
                phase={idx * 0.19}
                reducedMotion={reducedMotion}
              />
            )}
          </group>
        );
      })}

      {/* 4 Interactive Skill Clusters + Floating 3D Holographic Skill Cards */}
      {SKILL_CATEGORIES.map((category) => {
        const hub = hubMap[category.id];
        const isDimmed = activeCategory !== 'all' && activeCategory !== category.id;

        return (
          <group key={category.id}>
            {/* Cluster Hub Node */}
            <mesh position={hub}>
              <octahedronGeometry args={[0.16, 0]} />
              <meshStandardMaterial
                color={category.color}
                emissive={category.color}
                emissiveIntensity={isDimmed ? 0.5 : 2.1}
                toneMapped={false}
              />
            </mesh>

            {/* Skill Cards + Spoke Lines */}
            {category.skills.map((skill) => {
              const cardPos = [
                hub[0] + skill.offset[0] * cardOffsetScale,
                hub[1] + skill.offset[1] * cardOffsetScale,
                hub[2] + skill.offset[2] * cardOffsetScale,
              ];
              const isHighlighted = hoveredSkillId === skill.id;
              const isSelected = selectedSkillId === skill.id;

              return (
                <group key={skill.id}>
                  <Line
                    points={[hub, cardPos]}
                    color={category.color}
                    lineWidth={isHighlighted || isSelected ? 1.6 : 0.85}
                    transparent
                    opacity={isDimmed ? 0.15 : isHighlighted || isSelected ? 0.9 : 0.4}
                  />
                  <HolographicSkillCard
                    skill={skill}
                    categoryCode={category.code}
                    color={category.color}
                    position={cardPos}
                    isHighlighted={isHighlighted}
                    isSelected={isSelected}
                    isDimmed={isDimmed}
                    reducedMotion={reducedMotion}
                    onHover={onHoverSkill}
                    onSelect={onSelectSkill}
                  />
                </group>
              );
            })}
          </group>
        );
      })}
    </group>
  );
}
