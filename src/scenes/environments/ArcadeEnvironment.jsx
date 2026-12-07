import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Grid } from '@react-three/drei';
import { RETRO_THEME } from '@constants/theme';

export function ArcadeEnvironment({ gameStarted = false, reducedMotion = false }) {
  const gridGroupRef = useRef(null);
  const portalRef = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    const speed = gameStarted ? 2.4 : 0.75;
    if (gridGroupRef.current) {
      gridGroupRef.current.position.z = (gridGroupRef.current.position.z + delta * speed) % 2;
    }

    if (portalRef.current) {
      portalRef.current.rotation.z += delta * (gameStarted ? 0.55 : 0.14);
    }
  });

  return (
    <>
      <color attach="background" args={[RETRO_THEME.colors.bgVoid]} />
      <fog attach="fog" args={[RETRO_THEME.colors.bgVoid, 7.5, 22]} />

      {/* Three-point retro neon arcade lighting */}
      <ambientLight intensity={0.48} color="#7c3aed" />
      <hemisphereLight args={['#c084fc', '#050508', 0.45]} />
      <directionalLight position={[4, 6, 4]} intensity={1.35} color="#ff2a85" />
      <pointLight position={[-4.5, 2.2, 2.5]} intensity={14} distance={14} color="#39ff14" />
      <pointLight position={[3.2, -0.5, 3.2]} intensity={12} distance={12} color="#9d4edd" />

      {/* Animated neon perspective floor grid */}
      <group ref={gridGroupRef} position={[0, -2.25, 0]}>
        <Grid
          args={[34, 34]}
          cellSize={0.75}
          cellThickness={0.75}
          cellColor="#5a189a"
          sectionSize={3}
          sectionThickness={1.25}
          sectionColor="#ff2a85"
          fadeDistance={20}
          fadeStrength={1.6}
          infiniteGrid
        />
      </group>

      {/* Distant arcade horizon ring */}
      <group position={[0, 0.35, -7.8]} ref={portalRef}>
        <mesh>
          <torusGeometry args={[3.9, 0.045, 8, 48]} />
          <meshStandardMaterial
            color="#9d4edd"
            emissive="#9d4edd"
            emissiveIntensity={gameStarted ? 2.6 : 1.4}
            toneMapped={false}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 6]}>
          <torusGeometry args={[3.45, 0.025, 6, 24]} />
          <meshStandardMaterial
            color="#ff2a85"
            emissive="#ff2a85"
            emissiveIntensity={gameStarted ? 2.2 : 1.1}
            wireframe
            toneMapped={false}
          />
        </mesh>
      </group>
    </>
  );
}
