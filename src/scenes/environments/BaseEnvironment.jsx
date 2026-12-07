import { RETRO_THEME } from '@constants/theme';

export function BaseEnvironment() {
  return (
    <>
      <color attach="background" args={[RETRO_THEME.colors.bgVoid]} />
      <ambientLight intensity={0.4} color={RETRO_THEME.colors.neonPurple} />
    </>
  );
}
