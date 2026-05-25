import { ReactNode } from "react";

export function TopNav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-zinc-900/80 bg-zinc-950/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-zinc-300">
          <span className="inline-block h-2 w-2 rotate-45 bg-cyan-400 glow-cyan-sm" />
          <span className="text-white">FUTURE DETECTOR</span>
          <span className="text-zinc-600">//</span>
          <span className="text-zinc-500">V1.0</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-zinc-300">
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse-dot" />
            <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="hidden sm:inline">BIOMETRIC NODE ONLINE</span>
          <span className="sm:hidden">ONLINE</span>
        </div>
      </div>
    </header>
  );
}

export function CreatorBadge() {
  return (
    <div className="pointer-events-none fixed bottom-3 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] tracking-[0.25em] text-zinc-600 sm:text-[10px]">
      DEVELOPED BY SAID CHIBANI &amp; RAYANE BEY LABS © 2026
    </div>
  );
}

export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(2,132,199,0.08),transparent_60%)]" />
      <div className="absolute -left-32 top-32 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl animate-float-slow" />
      <div className="absolute right-0 top-1/2 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl animate-float-slower" />
      <div className="absolute left-1/2 bottom-10 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl animate-float-slow" />
    </div>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-zinc-950 text-white">
      <Backdrop />
      <TopNav />
      <main className="relative pt-24 pb-24">{children}</main>
      <CreatorBadge />
    </div>
  );
}
