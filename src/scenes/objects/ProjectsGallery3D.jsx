import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import { PROJECTS } from '@constants/projects';

function drawProjectEmblem(ctx, projectId, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 16;

  if (projectId === 'moneyverse') {
    // Pixel financial bar chart + coin diamond
    const bars = [
      [158, 286, 32, 64],
      [208, 252, 32, 98],
      [258, 220, 32, 130],
      [308, 184, 32, 166],
    ];
    bars.forEach(([x, y, w, h]) => ctx.fillRect(x, y, w, h));
    ctx.lineWidth = 5;
    ctx.strokeRect(136, 168, 240, 198);
  } else if (projectId === 'sahara') {
    // SOS radar pulse rings + center beacon
    [42, 78, 114].forEach((r, idx) => {
      ctx.beginPath();
      ctx.lineWidth = 4;
      ctx.globalAlpha = 1 - idx * 0.25;
      ctx.arc(256, 265, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    ctx.fillRect(242, 251, 28, 28);
  } else if (projectId === 'pulsetag') {
    // Stylized pixel QR grid + pulse line
    ctx.lineWidth = 5;
    ctx.strokeRect(172, 180, 168, 168);
    const blocks = [
      [192, 200, 36, 36],
      [284, 200, 36, 36],
      [192, 292, 36, 36],
      [244, 248, 24, 24],
      [284, 288, 20, 20],
      [304, 308, 16, 16],
    ];
    blocks.forEach(([x, y, w, h]) => ctx.fillRect(x, y, w, h));
  } else {
    // DoseSure Temporal Graph Neural Network nodes & edges
    const nodes = [
      [176, 224],
      [256, 186],
      [336, 228],
      [196, 316],
      [318, 314],
      [256, 260],
    ];
    const edges = [
      [0, 1],
      [1, 2],
      [0, 5],
      [1, 5],
      [2, 5],
      [3, 5],
      [4, 5],
      [3, 4],
    ];
    ctx.lineWidth = 4;
    edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(nodes[a][0], nodes[a][1]);
      ctx.lineTo(nodes[b][0], nodes[b][1]);
      ctx.stroke();
    });
    nodes.forEach(([x, y]) => {
      ctx.fillRect(x - 10, y - 10, 20, 20);
    });
  }

  ctx.restore();
}

function createProjectHoloTexture(project) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep holographic cyber background
    const grad = ctx.createLinearGradient(0, 0, 0, 640);
    grad.addColorStop(0, '#171133');
    grad.addColorStop(0.55, '#0b081b');
    grad.addColorStop(1, '#05050b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 640);

    // Subtle scanlines
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    for (let y = 0; y < 640; y += 8) {
      ctx.fillRect(0, y, 512, 2);
    }

    // Outer neon border + inner frame
    ctx.strokeStyle = project.color;
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, 488, 616);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, 456, 584);

    // Header mission badge
    ctx.fillStyle = project.color;
    ctx.fillRect(46, 54, 18, 18);
    ctx.font = 'bold 24px "Courier New", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(project.missionCode, 76, 63);

    // Top-right holographic status dot
    ctx.fillStyle = '#ff2a85';
    ctx.fillRect(442, 54, 18, 18);

    // Center stylized pixel emblem
    drawProjectEmblem(ctx, project.id, project.color);

    // Divider bar
    ctx.fillStyle = 'rgba(157, 78, 221, 0.45)';
    ctx.fillRect(46, 396, 420, 4);

    // Project Title
    ctx.save();
    ctx.shadowColor = project.color;
    ctx.shadowBlur = 22;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(project.title, 256, 456);
    ctx.restore();

    // Category subtitle
    ctx.fillStyle = project.color;
    ctx.font = 'bold 20px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(project.category, 256, 506);

    // Footer interactive CTA strip
    ctx.fillStyle = 'rgba(157, 78, 221, 0.22)';
    ctx.fillRect(46, 544, 420, 44);
    ctx.strokeStyle = project.color;
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 544, 420, 44);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px "Courier New", monospace';
    ctx.fillText('[ CLICK TO INSPECT ]', 256, 567);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function FloatingProjectCard3D({
  project,
  position,
  rotationY,
  scale,
  isHovered,
  isSelected,
  isInspected,
  reducedMotion,
  onHover,
  onSelect,
}) {
  const groupRef = useRef(null);
  const texture = useMemo(() => createProjectHoloTexture(project), [project]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const active = isHovered || isSelected;

    const targetScale = scale * (isSelected ? 1.14 : isHovered ? 1.1 : 1);
    const nextScale = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 7, delta);
    groupRef.current.scale.setScalar(nextScale);

    const targetZ = position[2] + (active ? 0.38 : 0);
    groupRef.current.position.z = THREE.MathUtils.damp(
      groupRef.current.position.z,
      targetZ,
      6.5,
      delta
    );

    const targetRotY = active
      ? 0
      : rotationY + (reducedMotion ? 0 : Math.sin(t * 0.8 + position[0]) * 0.06);
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetRotY,
      6,
      delta
    );
  });

  const frameIntensity = isSelected ? 2.8 : isHovered ? 2.2 : isInspected ? 1.65 : 1.15;

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.08}
      floatIntensity={reducedMotion ? 0 : 0.28}
    >
      <group
        ref={groupRef}
        position={position}
        rotation={[0, rotationY, 0]}
        scale={scale}
        onPointerOver={(event) => {
          event.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHover?.(project.id);
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          document.body.style.cursor = 'auto';
          onHover?.(null);
        }}
        onClick={(event) => {
          event.stopPropagation();
          onSelect?.(project.id);
        }}
      >
        {/* Glowing Holographic Slab Backing */}
        <mesh>
          <boxGeometry args={[1.44, 1.78, 0.065]} />
          <meshStandardMaterial
            color={project.color}
            emissive={project.color}
            emissiveIntensity={frameIntensity}
            roughness={0.22}
            metalness={0.68}
            toneMapped={false}
          />
        </mesh>

        {/* Crisp Front Holographic Artwork Face */}
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[1.36, 1.7]} />
          <meshBasicMaterial map={texture} transparent opacity={0.97} toneMapped={false} />
        </mesh>

        {/* Subtle Glowing Base Rail Under Card */}
        <mesh position={[0, -1.04, 0]}>
          <boxGeometry args={[1.12, 0.04, 0.14]} />
          <meshStandardMaterial
            color={isInspected ? '#39ff14' : '#9d4edd'}
            emissive={isInspected ? '#39ff14' : '#9d4edd'}
            emissiveIntensity={frameIntensity}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function ProjectsGallery3D({
  levelThreeProgressRef,
  levelFourProgressRef,
  hoveredProjectId = null,
  selectedProjectId = null,
  inspectedProjectIds,
  levelThreeComplete = false,
  reducedMotion = false,
  onHoverProject,
  onSelectProject,
}) {
  const rootRef = useRef(null);
  const pulseRef = useRef(null);
  const { viewport } = useThree();
  const isCompact = viewport.width < 7.2;

  const cardPositions = useMemo(
    () => PROJECTS.map((p) => (isCompact ? p.compactPosition : p.galleryPosition)),
    [isCompact]
  );

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const progress = levelThreeProgressRef?.current ?? 0;
    const levelFour = levelFourProgressRef?.current ?? 0;
    const enterReveal = THREE.MathUtils.clamp((progress - 0.12) / 0.58, 0, 1);
    const exitFade = 1 - THREE.MathUtils.clamp((levelFour - 0.08) / 0.45, 0, 1);
    const reveal = enterReveal * exitFade;

    const targetScale = Math.max(0.001, reveal);
    const nextScale = reducedMotion
      ? targetScale
      : THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 5.2, delta);
    rootRef.current.scale.setScalar(nextScale);
    rootRef.current.visible = nextScale > 0.02;

    const targetY = THREE.MathUtils.lerp(-2.5, 0.18, reveal);
    rootRef.current.position.y = reducedMotion
      ? targetY
      : THREE.MathUtils.damp(rootRef.current.position.y, targetY, 4.5, delta);

    if (pulseRef.current && !reducedMotion) {
      const t = (state.clock.elapsedTime * (levelThreeComplete ? 0.65 : 0.35)) % 1;
      const start = cardPositions[0];
      const end = cardPositions[cardPositions.length - 1];
      pulseRef.current.position.set(
        THREE.MathUtils.lerp(start[0], end[0], t),
        THREE.MathUtils.lerp(start[1] - 1.05, end[1] - 1.05, t),
        THREE.MathUtils.lerp(start[2], end[2], t)
      );
    }
  });

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  const railPoints = useMemo(
    () => cardPositions.map(([x, y, z]) => [x, y - 1.05, z]),
    [cardPositions]
  );

  return (
    <group ref={rootRef} scale={0.001} visible={false}>
      {/* Glowing Curved Gallery Connector Rail */}
      <Line
        points={railPoints}
        color={levelThreeComplete ? '#39ff14' : '#ff2a85'}
        lineWidth={1.6}
        transparent
        opacity={0.7}
      />
      <mesh ref={pulseRef} position={railPoints[0]}>
        <boxGeometry args={[0.1, 0.1, 0.1]} />
        <meshBasicMaterial color="#39ff14" toneMapped={false} />
      </mesh>

      {/* 4 Floating 3D Holographic Project Cards */}
      {PROJECTS.map((project, idx) => (
        <FloatingProjectCard3D
          key={project.id}
          project={project}
          position={cardPositions[idx]}
          rotationY={isCompact ? 0 : project.galleryRotationY}
          scale={isCompact ? 0.68 : 0.92}
          isHovered={hoveredProjectId === project.id}
          isSelected={selectedProjectId === project.id}
          isInspected={Boolean(inspectedProjectIds?.has(project.id))}
          reducedMotion={reducedMotion}
          onHover={onHoverProject}
          onSelect={onSelectProject}
        />
      ))}
    </group>
  );
}
