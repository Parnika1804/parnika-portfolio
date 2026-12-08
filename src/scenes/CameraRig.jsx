import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap } from '@utils/gsap';

export function CameraRig({
  pointerRef,
  scrollProgressRef,
  levelTwoProgressRef,
  levelThreeProgressRef,
  levelFourProgressRef,
  finalLevelProgressRef,
  gameStarted = false,
  reducedMotion = false,
}) {
  const size = useThree((s) => s.size);
  const rigRef = useRef({ z: 5.8, fov: 44 });

  useEffect(() => {
    const isCompact = size.width < 768;
    const targetZ = gameStarted ? (isCompact ? 5.6 : 4.75) : isCompact ? 6.8 : 5.8;
    const targetFov = gameStarted ? 49 : isCompact ? 48 : 44;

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
    const scroll = scrollProgressRef?.current ?? 0;
    const levelTwo = levelTwoProgressRef?.current ?? 0;
    const levelThree = levelThreeProgressRef?.current ?? 0;
    const levelFour = levelFourProgressRef?.current ?? 0;
    const finalLevel = finalLevelProgressRef?.current ?? 0;

    // Smooth camera glide across Hero -> Level 01 -> Level 02 -> Level 03 -> Level 04 -> Final Portal
    const scrollOffsetX = scroll * -0.45 * (1 - levelTwo);
    const scrollOffsetY =
      scroll * -0.35 * (1 - levelTwo) +
      levelTwo * 0.2 +
      levelThree * 0.1 -
      levelFour * 0.08 +
      finalLevel * 0.14;
    const scrollOffsetZ =
      scroll * 0.45 + levelTwo * 1.15 + levelThree * 0.35 - levelFour * 0.4 - finalLevel * 0.25;

    const targetX = px * 0.65 + scrollOffsetX;
    const targetY = 0.25 + py * 0.4 + scrollOffsetY;
    const targetZ = rigRef.current.z + scrollOffsetZ;

    cam.position.set(
      THREE.MathUtils.damp(cam.position.x, targetX, 3.8, delta),
      THREE.MathUtils.damp(cam.position.y, targetY, 3.8, delta),
      THREE.MathUtils.damp(cam.position.z, targetZ, 4.2, delta)
    );

    if ('fov' in cam && Math.abs(cam.fov - rigRef.current.fov) > 0.02) {
      cam.fov = rigRef.current.fov;
      cam.updateProjectionMatrix();
    }

    cam.lookAt(
      px * 0.18 + scroll * -0.15 * (1 - levelTwo),
      py * 0.1 + scroll * -0.12 * (1 - levelTwo) + levelTwo * 0.18,
      0
    );
  });

  return null;
}
