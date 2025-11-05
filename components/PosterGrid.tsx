"use client";

import { useMemo, useState } from "react";
import Poster from "@/components/Poster";

export default function PosterGrid({ seeds, palette }: { seeds: string[]; palette: "vibrant" | "sunset" | "ocean" | "retro" }) {
  const [active, setActive] = useState<string | null>(null);

  const grid = useMemo(() => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {seeds.map((seed) => (
        <Poster key={seed} seed={seed} palette={palette} onClick={() => setActive(seed)} />
      ))}
    </div>
  ), [seeds, palette]);

  return (
    <div>
      {grid}

      {active && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6" onClick={() => setActive(null)}>
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <Poster seed={active} palette={palette} size={880} />
            <button className="absolute top-3 right-3 bg-black/70 text-white rounded-full w-10 h-10 hover:bg-black/80" onClick={() => setActive(null)} aria-label="Close">?</button>
          </div>
        </div>
      )}
    </div>
  );
}
