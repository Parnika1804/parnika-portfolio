import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArcadeLoader, CrtOverlay, GamingHud, MainLayout } from '@components';
import { HeroScene, SceneCanvas } from '@scenes';
import { HeroSection } from '@sections';
import { usePointerParallax } from '@hooks/usePointerParallax';
import { useReducedMotion } from '@hooks/useReducedMotion';

export function App() {
  const reducedMotion = useReducedMotion();
  const { pointerRef, parallaxX, parallaxY } = usePointerParallax(reducedMotion);

  const [sceneReady, setSceneReady] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);
  const [credits, setCredits] = useState(1);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleToggleStartGame = useCallback(() => {
    setGameStarted((prev) => {
      const next = !prev;
      if (next) setCredits((c) => Math.min(99, c + 1));
      return next;
    });
  }, []);

  const handleToggleCrt = useCallback(() => {
    setCrtEnabled((prev) => !prev);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ArcadeLoader isReady={sceneReady} />
      <CrtOverlay enabled={crtEnabled} />
      <GamingHud
        pointerRef={pointerRef}
        crtEnabled={crtEnabled}
        onToggleCrt={handleToggleCrt}
        gameStarted={gameStarted}
        credits={credits}
      />
      <MainLayout
        scene={
          <SceneCanvas onFallback={handleSceneReady}>
            <HeroScene
              pointerRef={pointerRef}
              gameStarted={gameStarted}
              onReady={handleSceneReady}
            />
          </SceneCanvas>
        }
      >
        <HeroSection
          isReady={sceneReady}
          gameStarted={gameStarted}
          onStartGame={handleToggleStartGame}
          parallaxX={parallaxX}
          parallaxY={parallaxY}
        />
      </MainLayout>
    </MotionConfig>
  );
}

export default App;
