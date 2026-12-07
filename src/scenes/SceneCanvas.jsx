import { Suspense, useCallback, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, Preload } from '@react-three/drei';
import { RETRO_THEME } from '@constants/theme';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { WebGLErrorBoundary } from '@components/common/WebGLErrorBoundary';
import { BaseEnvironment } from './environments/BaseEnvironment';

export function SceneCanvas({ children, frameloop = 'always', includeBaseEnvironment = false, onFallback }) {
  const prefersReducedMotion = useReducedMotion();
  const [contextLost, setContextLost] = useState(false);

  const handleCreated = useCallback(
    ({ gl }) => {
      const canvas = gl.domElement;
      const onLost = (event) => {
        event.preventDefault();
        setContextLost(true);
        onFallback?.();
      };
      const onRestored = () => {
        setContextLost(false);
      };
      canvas.addEventListener('webglcontextlost', onLost, false);
      canvas.addEventListener('webglcontextrestored', onRestored, false);
    },
    [onFallback]
  );

  if (contextLost) {
    return <div className="scene-stage fallback-retro-grid" aria-hidden="true" />;
  }

  return (
    <WebGLErrorBoundary onError={onFallback}>
      <div className="scene-stage" aria-hidden="true">
        <Canvas
          dpr={RETRO_THEME.canvas.defaultDpr}
          frameloop={prefersReducedMotion ? 'demand' : frameloop}
          camera={RETRO_THEME.canvas.camera}
          onCreated={handleCreated}
          gl={{
            antialias: false,
            powerPreference: 'high-performance',
            alpha: false,
          }}
        >
          <Suspense fallback={null}>
            {includeBaseEnvironment && <BaseEnvironment />}
            {children}
            <AdaptiveDpr pixelated />
            <Preload all />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
