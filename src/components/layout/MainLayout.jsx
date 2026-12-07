export function MainLayout({ scene, children }) {
  return (
    <>
      {scene}
      <main className="app-shell">{children}</main>
    </>
  );
}
