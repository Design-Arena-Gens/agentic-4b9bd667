"use client";

import { useMemo, useState } from "react";
import Poster from "@/components/Poster";
import PosterGrid from "@/components/PosterGrid";

export default function Page() {
  const [seedBase, setSeedBase] = useState(() => Math.floor(Math.random() * 1_000_000));
  const [palette, setPalette] = useState<"vibrant" | "sunset" | "ocean" | "retro">("vibrant");

  const seeds = useMemo(() => Array.from({ length: 6 }, (_, i) => `${seedBase}-${i}`), [seedBase]);

  return (
    <main className="relative px-6 md:px-10 lg:px-14 py-10 md:py-14">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-35" style={{background:"radial-gradient(circle at 30% 30%, #ff4ecd, transparent 60%)"}} />
        <div className="absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-35" style={{background:"radial-gradient(circle at 70% 70%, #00e6ff, transparent 60%)"}} />
      </div>

      <header className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
        <h1 className="text-5xl sm:text-6xl md:text-7xl tracking-tight [font-variation-settings:'wght'_800] font-[var(--font-display)] leading-none neon">
          FRAGGLE ROCK
        </h1>
        <div className="glass rounded-xl p-3 flex items-center gap-2">
          <label className="text-sm text-white/70 pr-1">Palette</label>
          <select
            className="bg-white/10 rounded-lg px-3 py-2 text-sm border border-white/15 hover:bg-white/15"
            value={palette}
            onChange={(e) => setPalette(e.target.value as any)}
          >
            <option value="vibrant">Vibrant</option>
            <option value="sunset">Sunset</option>
            <option value="ocean">Ocean</option>
            <option value="retro">Retro</option>
          </select>
          <button
            className="ml-2 px-3 py-2 rounded-lg bg-yellow-400 text-black font-semibold hover:-translate-y-0.5 active:translate-y-0"
            onClick={() => setSeedBase(Math.floor(Math.random() * 1_000_000))}
          >
            Randomize
          </button>
        </div>
      </header>

      <p className="max-w-3xl mx-auto mt-6 text-center text-white/80 text-lg">
        Explore bold, generative posters inspired by the energy of Fraggle Rock. Click a poster to view larger, or download a high-resolution PNG.
      </p>

      <section className="max-w-7xl mx-auto mt-10">
        <PosterGrid seeds={seeds} palette={palette} />
      </section>

      <footer className="max-w-7xl mx-auto mt-16 text-center text-white/60 text-sm">
        Built for fans. No copyrighted imagery is used; all posters are algorithmically generated.
      </footer>
    </main>
  );
}
