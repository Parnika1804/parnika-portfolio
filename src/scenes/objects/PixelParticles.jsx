import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 135;
const PALETTE = ['#ff2a85', '#39ff14', '#9d4edd'];

function seededRandom(seed) {
  const x = Math.sin(seed * 91.3458) * 47453.5453;
  return x - Math.floor(x);
}

export function PixelParticles({ gameStarted = false, reducedMotion = false }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, idx) => ({
        x: (seededRandom(idx * 3 + 1) - 0.5) * 18,
        initialY: (seededRandom(idx * 3 + 2) - 0.5) * 10,
        z: -1.5 - seededRandom(idx * 3 + 3) * 11,
        scale: 0.035 + seededRandom(idx * 5 + 4) * 0.055,
        speed: 0.18 + seededRandom(idx * 7 + 5) * 0.45,
        phase: seededRandom(idx * 11 + 6) * Math.PI * 2,
        color: new THREE.Color(PALETTE[idx % PALETTE.length]),
      })),
    []
  );

  const yPositionsRef = useRef(null);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const yPositions = new Float32Array(PARTICLE_COUNT);
    particles.forEach((p, idx) => {
      yPositions[idx] = p.initialY;
      dummy.position.set(p.x, p.initialY, p.z);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      mesh.setColorAt(idx, p.color);
    });
    yPositionsRef.current = yPositions;

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [dummy, particles]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    const yPositions = yPositionsRef.current;
    if (reducedMotion || !mesh || !yPositions) return;

    const t = state.clock.elapsedTime;
    const speedMult = gameStarted ? 2.6 : 1;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = particles[i];
      let nextY = yPositions[i] + delta * p.speed * speedMult;
      if (nextY > 5.2) nextY = -4.6;
      yPositions[i] = nextY;

      dummy.position.set(p.x + Math.sin(t * 0.6 + p.phase) * 0.14, nextY, p.z);
      dummy.rotation.set(t * 0.5 + p.phase, t * 0.7 + p.phase, 0);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}
