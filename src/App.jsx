import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArcadeLoader, CrtOverlay, GamingHud, MainLayout } from '@components';
import { HeroScene, SceneCanvas } from '@scenes';
import { AboutSection, HeroSection } from '@sections';
import { usePointerParallax } from '@hooks/usePointerParallax';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { useScrollProgress } from '@hooks/useScrollProgress';

export function App() {
  const reducedMotion = useReducedMotion();
  const { pointerRef, parallaxX, parallaxY } = usePointerParallax(reducedMotion);
  const { scrollProgressRef, activeLevel } = useScrollProgress();

  const [sceneReady, setSceneReady] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);
  const [levelOneComplete, setLevelOneComplete] = useState(false);
  const [credits, setCredits] = useState(1);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleToggleStartGame = useCallback(() => {
    setGameStarted((prev) => {
      const next = !prev;
      if (next) {
        setCredits((c) => Math.min(99, c + 1));
        setTimeout(() => {
          const levelOneEl = document.getElementById('level-01');
          levelOneEl?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }, 420);
      }
      return next;
    });
  }, [reducedMotion]);

  const handleToggleCrt = useCallback(() => {
    setCrtEnabled((prev) => !prev);
  }, []);

  const handleLevelCompleteChange = useCallback((completed) => {
    setLevelOneComplete(completed);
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
        activeLevel={activeLevel}
        levelOneComplete={levelOneComplete}
        credits={credits}
      />
      <MainLayout
        scene={
          <SceneCanvas onFallback={handleSceneReady}>
            <HeroScene
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              gameStarted={gameStarted}
              levelOneComplete={levelOneComplete}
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
        <AboutSection onLevelCompleteChange={handleLevelCompleteChange} />
      </MainLayout>
    </MotionConfig>
  );
}

export default App;
