"use client";

import { useMemo, useRef } from "react";
import { createSeededRandom } from "@/lib/random";
import { getPalette } from "@/lib/palettes";
import { downloadSvgAsPng } from "@/lib/svgExport";

export type PosterProps = {
  seed: string;
  palette: "vibrant" | "sunset" | "ocean" | "retro";
  size?: number; // px width (square)
  onClick?: () => void;
};

export default function Poster({ seed, palette, size = 560, onClick }: PosterProps) {
  const rand = useMemo(() => createSeededRandom(seed), [seed]);
  const { bg, accents, text } = useMemo(() => getPalette(palette), [palette]);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Geometry
  const circles = useMemo(() => {
    const count = 18 + Math.floor(rand() * 16);
    const items = [] as Array<{ x: number; y: number; r: number; color: string; alpha: number }>;
    for (let i = 0; i < count; i++) {
      items.push({
        x: rand(),
        y: rand(),
        r: 0.05 + rand() * 0.16,
        color: accents[Math.floor(rand() * accents.length)],
        alpha: 0.25 + rand() * 0.55,
      });
    }
    return items;
  }, [rand, accents]);

  const squiggles = useMemo(() => {
    const count = 6 + Math.floor(rand() * 6);
    const items = [] as Array<{ path: string; width: number; color: string; alpha: number }>;
    for (let i = 0; i < count; i++) {
      const steps = 12 + Math.floor(rand() * 10);
      const amplitude = 40 + rand() * 80;
      const startY = 80 + rand() * (size - 160);
      const points: Array<[number, number]> = [];
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const x = 40 + t * (size - 80);
        const y = startY + Math.sin(t * Math.PI * (1.5 + rand() * 2.5)) * amplitude * (0.5 + rand());
        points.push([x, y]);
      }
      const d = points.map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`)).join(" ");
      items.push({ path: d, width: 6 + rand() * 16, color: accents[Math.floor(rand() * accents.length)], alpha: 0.25 + rand() * 0.5 });
    }
    return items;
  }, [rand, accents, size]);

  const title = useMemo(() => {
    const titles = [
      "Dance Your Cares Away",
      "Down in Fraggle Rock",
      "Let the Music Play",
      "Wembley?s Rhythm",
      "Boober?s Blues",
      "Gobo?s Quest",
      "Red?s Rocket",
      "Fraggle Groove",
    ];
    return titles[Math.floor(rand() * titles.length)];
  }, [rand]);

  const handleDownload = () => {
    if (!svgRef.current) return;
    downloadSvgAsPng(svgRef.current, `fraggle-rock-${seed}.png`, size * 2);
  };

  return (
    <div className="group relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        className="rounded-2xl poster-shadow cursor-pointer hover:-translate-y-1 active:translate-y-0"
        onClick={onClick}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`grad-${seed}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accents[0]} stopOpacity="0.7" />
            <stop offset="100%" stopColor={accents[1 % accents.length]} stopOpacity="0.7" />
          </linearGradient>
          <filter id={`grain-${seed}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feBlend mode="overlay" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.08" />
            </feComponentTransfer>
          </filter>
        </defs>

        <rect x="0" y="0" width={size} height={size} fill={bg} />
        <rect x="0" y="0" width={size} height={size} fill={`url(#grad-${seed})`} opacity="0.35" />

        {circles.map((c, i) => (
          <circle key={i} cx={c.x * size} cy={c.y * size} r={c.r * size} fill={c.color} opacity={c.alpha} />
        ))}
        {squiggles.map((s, i) => (
          <path key={i} d={s.path} stroke={s.color} strokeWidth={s.width} opacity={s.alpha} fill="none" strokeLinecap="round" />
        ))}

        <g filter={`url(#grain-${seed})`} opacity="0.45">
          <rect x="0" y="0" width={size} height={size} fill="#000" />
        </g>

        <text x={size * 0.08} y={size * 0.82} fill={text} fontSize={size * 0.12} fontFamily="var(--font-display)" letterSpacing={2}>
          FRAGGLE
        </text>
        <text x={size * 0.08} y={size * 0.92} fill={text} fontSize={size * 0.12} fontFamily="var(--font-display)" letterSpacing={2}>
          ROCK
        </text>

        <text x={size * 0.08} y={size * 0.1} fill={text} opacity="0.9" fontSize={size * 0.04} fontFamily="var(--font-body)" >
          {title}
        </text>
      </svg>

      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100">
        <button
          onClick={(e) => { e.stopPropagation(); handleDownload(); }}
          className="px-3 py-1.5 rounded-lg bg-black/70 text-white text-xs border border-white/15 hover:bg-black/80"
        >
          Download PNG
        </button>
      </div>
    </div>
  );
}
