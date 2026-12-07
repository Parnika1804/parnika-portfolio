import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap } from '@utils/gsap';

export function CameraRig({ pointerRef, gameStarted = false, reducedMotion = false }) {
  const size = useThree((s) => s.size);
  const rigRef = useRef({ z: 5.8, fov: 44 });

  useEffect(() => {
    const isCompact = size.width < 768;
    const targetZ = gameStarted ? (isCompact ? 5.6 : 4.55) : isCompact ? 6.8 : 5.8;
    const targetFov = gameStarted ? 50 : isCompact ? 48 : 44;

    if (reducedMotion) {
      rigRef.current.z = targetZ;
      rigRef.current.fov = targetFov;
      return undefined;
    }

    const tween = gsap.to(rigRef.current, {
      z: targetZ,
      fov: targetFov,
      duration: 1.15,
      ease: 'power3.inOut',
    });

    return () => {
      tween.kill();
    };
  }, [gameStarted, reducedMotion, size.width]);

  useFrame((state, delta) => {
    const cam = state.camera;
    const px = reducedMotion ? 0 : pointerRef?.current?.x ?? 0;
    const py = reducedMotion ? 0 : pointerRef?.current?.y ?? 0;

    const targetX = px * 0.65;
    const targetY = 0.25 + py * 0.4;

    cam.position.set(
      THREE.MathUtils.damp(cam.position.x, targetX, 3.8, delta),
      THREE.MathUtils.damp(cam.position.y, targetY, 3.8, delta),
      THREE.MathUtils.damp(cam.position.z, rigRef.current.z, 4.2, delta)
    );

    if ('fov' in cam && Math.abs(cam.fov - rigRef.current.fov) > 0.02) {
      cam.fov = rigRef.current.fov;
      cam.updateProjectionMatrix();
    }

    cam.lookAt(px * 0.18, py * 0.1, 0);
  });

  return null;
}
