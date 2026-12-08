export function MainLayout({ scene, children }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed top-3 left-3 z-50 border-2 border-electric-green bg-void px-3 py-2 font-ui text-xs text-electric-green focus:not-sr-only"
      >
        Skip to portfolio content
      </a>
      {scene}
      <main id="main-content" className="app-shell">
        {children}
      </main>
    </>
  );
}
