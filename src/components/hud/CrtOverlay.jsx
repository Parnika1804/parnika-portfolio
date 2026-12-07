export function CrtOverlay({ enabled = true }) {
  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle horizontal scanlines */}
      <div className="crt-scanlines absolute inset-0 opacity-45" />
      {/* Soft phosphor monitor sweep */}
      <div className="crt-phosphor-bar absolute inset-x-0 top-0 h-28 opacity-65" />
      {/* Deep arcade screen vignette */}
      <div className="crt-vignette absolute inset-0" />
    </div>
  );
}
