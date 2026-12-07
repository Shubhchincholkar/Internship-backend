export default function Navbar() {
  return (
    <nav className="glass sticky top-0 z-10 flex items-center justify-between px-6 py-4">
      <h1 className="text-xl font-semibold tracking-wide">
        <span className="neon-text">Admin</span>Panel
      </h1>
      <div className="flex items-center gap-4">
        <span className="hidden text-sm text-[var(--color-muted)] sm:block">
          Welcome back, Admin
        </span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-neon)] to-[var(--color-neon-2)] text-sm font-bold">
          A
        </div>
      </div>
    </nav>
  );
}
