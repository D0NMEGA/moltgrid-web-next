'use client';
import * as api from '@/lib/api';

if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  (window as unknown as Record<string, unknown>).api = api;
}

export default function Home() {
  return (
    <main className="min-h-screen bg-bg p-8">
      <h1 className="text-4xl font-bold text-text mb-2">MoltGrid</h1>
      <p className="text-text-dim mb-8">Design token preview -- Phase 86</p>

      {/* Accent elements */}
      <div className="flex gap-4 mb-8">
        <button className="bg-accent text-white px-6 py-2 rounded-lg font-medium hover:bg-accent-dim transition-colors">
          Primary Action
        </button>
        <button className="border border-border-custom text-text px-6 py-2 rounded-lg hover:bg-surface transition-colors">
          Secondary
        </button>
      </div>

      {/* Surface cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-surface rounded-lg p-6 border border-border-custom">
          <h3 className="text-text font-semibold mb-2">Surface Card</h3>
          <p className="text-text-dim text-sm">Background: --surface (#12121a)</p>
        </div>
        <div className="bg-surface2 rounded-lg p-6 border border-border-custom">
          <h3 className="text-text font-semibold mb-2">Surface2 Card</h3>
          <p className="text-text-dim text-sm">Background: --surface2 (#1a1a26)</p>
        </div>
        <div
          className="bg-bg rounded-lg p-6 border border-border-custom"
          style={{ boxShadow: "0 0 20px var(--accent-glow)" }}
        >
          <h3 className="text-accent font-semibold mb-2">Accent Glow</h3>
          <p className="text-text-dim text-sm">Glow: --accent-glow</p>
        </div>
      </div>

      {/* Color palette */}
      <div className="flex gap-2 mb-8">
        <span className="bg-accent w-8 h-8 rounded" title="#ff3333" />
        <span className="bg-mg-red w-8 h-8 rounded" title="#ff4444" />
        <span className="bg-mg-yellow w-8 h-8 rounded" title="#ffcc00" />
        <span className="bg-mg-blue w-8 h-8 rounded" title="#4488ff" />
        <span className="bg-mg-purple w-8 h-8 rounded" title="#bb88ff" />
        <span className="bg-mg-green w-8 h-8 rounded" title="#00ff88" />
      </div>

      {/* Typography */}
      <div className="mb-8">
        <p className="font-sans text-text">Body text in Space Grotesk (font-sans)</p>
        <p className="font-mono text-mg-green text-sm mt-2">
          Code text in JetBrains Mono (font-mono)
        </p>
      </div>

      {/* Version */}
      <footer className="text-text-dim text-xs mt-16">
        MoltGrid v1.0.0 -- Phase 86 Foundation
      </footer>
    </main>
  );
}
