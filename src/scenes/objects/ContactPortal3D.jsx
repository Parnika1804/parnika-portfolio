import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import { SOCIAL_LINKS } from '@constants/contact';

function OrbitingRelayNode({ social, angleOffset, radius, isHighlighted, reducedMotion }) {
  const meshRef = useRef(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = reducedMotion ? 0 : state.clock.elapsedTime * 0.65;
    const angle = angleOffset + t;
    meshRef.current.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius * 0.72,
      Math.sin(angle * 2) * 0.35
    );

    const targetScale = isHighlighted ? 1.45 : 1;
    const nextScale = THREE.MathUtils.damp(meshRef.current.scale.x, targetScale, 8, delta);
    meshRef.current.scale.setScalar(nextScale);

    if (!reducedMotion) {
      meshRef.current.rotation.y += delta * 1.4;
      meshRef.current.rotation.x += delta * 0.9;
    }
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[0.17, 0]} />
      <meshStandardMaterial
        color={social.color}
        emissive={social.color}
        emissiveIntensity={isHighlighted ? 2.8 : 1.65}
        toneMapped={false}
      />
    </mesh>
  );
}

export function ContactPortal3D({
  finalLevelProgressRef,
  hoveredSocialId = null,
  portalHovered = false,
  finalLevelComplete = false,
  reducedMotion = false,
  onPortalHover,
  onPortalActivate,
}) {
  const rootRef = useRef(null);
  const outerRingRef = useRef(null);
  const midRingRef = useRef(null);
  const innerVortexRef = useRef(null);
  const beaconRef = useRef(null);

  const { viewport } = useThree();
  const isCompact = viewport.width < 7.2;

  const activeSocialColor = useMemo(() => {
    const found = SOCIAL_LINKS.find((s) => s.id === hoveredSocialId);
    return found ? found.color : finalLevelComplete ? '#39ff14' : '#ff2a85';
  }, [hoveredSocialId, finalLevelComplete]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const progress = finalLevelProgressRef?.current ?? 0;
    const reveal = THREE.MathUtils.clamp((progress - 0.12) / 0.58, 0, 1);

    const energized = portalHovered || Boolean(hoveredSocialId) || finalLevelComplete;
    const baseScale = (isCompact ? 0.72 : 1) * (energized ? 1.07 : 1);
    const targetScale = Math.max(0.001, reveal * baseScale);
    const nextScale = reducedMotion
      ? targetScale
      : THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 5.2, delta);
    rootRef.current.scale.setScalar(nextScale);
    rootRef.current.visible = nextScale > 0.02;

    const targetY = THREE.MathUtils.lerp(-2.5, isCompact ? 0.55 : 0.35, reveal);
    rootRef.current.position.y = reducedMotion
      ? targetY
      : THREE.MathUtils.damp(rootRef.current.position.y, targetY, 4.5, delta);

    if (reducedMotion) return;

    const speedMult = energized ? 2.2 : 1;
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.25 * speedMult;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z -= delta * 0.55 * speedMult;
      midRingRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.9) * 0.16;
    }
    if (innerVortexRef.current) {
      innerVortexRef.current.rotation.z += delta * 1.15 * speedMult;
      innerVortexRef.current.rotation.y += delta * 0.65 * speedMult;
    }
    if (beaconRef.current) {
      beaconRef.current.rotation.y -= delta * 1.4 * speedMult;
      beaconRef.current.rotation.x += delta * 0.7 * speedMult;
    }
  });

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  const glowIntensity =
    portalHovered || hoveredSocialId ? 2.6 : finalLevelComplete ? 2.2 : 1.45;

  const anchorLines = useMemo(
    () => [
      [
        [-2.35, -1.25, -0.35],
        [-1.55, -0.35, 0],
      ],
      [
        [2.35, -1.25, -0.35],
        [1.55, -0.35, 0],
      ],
      [
        [-2.35, -1.25, -0.35],
        [2.35, -1.25, -0.35],
      ],
    ],
    []
  );

  return (
    <group ref={rootRef} scale={0.001} visible={false}>
      <Float
        speed={reducedMotion ? 0 : 1.6}
        rotationIntensity={reducedMotion ? 0 : 0.06}
        floatIntensity={reducedMotion ? 0 : 0.22}
      >
        <group
          onPointerOver={(event) => {
            event.stopPropagation();
            document.body.style.cursor = 'pointer';
            onPortalHover?.(true);
          }}
          onPointerOut={(event) => {
            event.stopPropagation();
            document.body.style.cursor = 'auto';
            onPortalHover?.(false);
          }}
          onClick={(event) => {
            event.stopPropagation();
            onPortalActivate?.();
          }}
        >
          {/* Outer Octagonal Neon Portal Gate */}
          <mesh ref={outerRingRef}>
            <torusGeometry args={[1.62, 0.075, 8, 8]} />
            <meshStandardMaterial
              color={activeSocialColor}
              emissive={activeSocialColor}
              emissiveIntensity={glowIntensity}
              roughness={0.22}
              metalness={0.75}
              toneMapped={false}
            />
          </mesh>

          {/* Counter-Rotating Electric Green Energy Ring */}
          <mesh ref={midRingRef}>
            <torusGeometry args={[1.28, 0.045, 6, 8]} />
            <meshStandardMaterial
              color="#39ff14"
              emissive="#39ff14"
              emissiveIntensity={glowIntensity * 0.95}
              toneMapped={false}
            />
          </mesh>

          {/* Inner Purple Wireframe Vortex */}
          <mesh ref={innerVortexRef}>
            <torusGeometry args={[0.92, 0.032, 6, 16]} />
            <meshStandardMaterial
              color="#9d4edd"
              emissive="#9d4edd"
              emissiveIntensity={glowIntensity}
              wireframe
              toneMapped={false}
            />
          </mesh>

          {/* Translucent Portal Core Field */}
          <mesh>
            <circleGeometry args={[1.2, 8]} />
            <meshBasicMaterial
              color="#140b2d"
              transparent
              opacity={portalHovered || finalLevelComplete ? 0.58 : 0.42}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Central Signal Beacon Crystal */}
          <mesh ref={beaconRef}>
            <octahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial
              color={activeSocialColor}
              emissive={activeSocialColor}
              emissiveIntensity={glowIntensity * 1.15}
              roughness={0.18}
              metalness={0.8}
              toneMapped={false}
            />
          </mesh>

          {/* Twin Stepped Arcade Portal Pillars */}
          <mesh position={[-1.92, -0.35, -0.15]}>
            <boxGeometry args={[0.22, 1.85, 0.28]} />
            <meshStandardMaterial color="#181134" roughness={0.35} metalness={0.7} />
          </mesh>
          <mesh position={[1.92, -0.35, -0.15]}>
            <boxGeometry args={[0.22, 1.85, 0.28]} />
            <meshStandardMaterial color="#181134" roughness={0.35} metalness={0.7} />
          </mesh>

          {/* 3 Orbiting Social Relay Satellites (GitHub, LinkedIn, Email) */}
          {SOCIAL_LINKS.map((social, idx) => (
            <OrbitingRelayNode
              key={social.id}
              social={social}
              angleOffset={(idx * Math.PI * 2) / SOCIAL_LINKS.length}
              radius={2.15}
              isHighlighted={hoveredSocialId === social.id || finalLevelComplete}
              reducedMotion={reducedMotion}
            />
          ))}
        </group>
      </Float>

      {/* Glowing Base Portal Anchor Beams */}
      {anchorLines.map((pts, idx) => (
        <Line
          key={idx}
          points={pts}
          color={idx === 2 ? '#39ff14' : '#9d4edd'}
          lineWidth={1.5}
          transparent
          opacity={0.7}
        />
      ))}
    </group>
  );
}
