"use client";

import { useState } from "react";
import clsx from "clsx";

export type Shot = { src: string; caption?: string; fit?: "cover" | "contain"; bg?: string };

/**
 * Several screens shown one at a time: tabs name each screen, and the
 * screen keeps its own proportions (tall phone shots are centred, never
 * stretched or cropped).
 */
export function ShotTabs({ shots }: { shots: Shot[] }) {
  const [i, setI] = useState(0);
  const cur = shots[i];
  const label = (s: Shot, k: number) => (s.caption ? s.caption.split(" — ")[0] : `Screen ${k + 1}`);
  return (
    <div className="mt-6">
      <div role="tablist" aria-label="Screens" className="no-scrollbar -mx-6 flex gap-1.5 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:px-0">
        {shots.map((s, k) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={clsx(
              "h-9 shrink-0 whitespace-nowrap rounded-xl px-3.5 text-[13px] transition-colors",
              k === i ? "bg-[#ecebf2] text-[#1c1b1a]" : "bg-white/[0.05] text-[#b9b7c8] ring-1 ring-white/10 hover:text-white"
            )}
          >
            {label(s, k)}
          </button>
        ))}
      </div>
      <figure className="mt-4">
        <div className="flex max-h-[78svh] items-start justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]" style={cur.bg ? { background: cur.bg } : undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={cur.src} src={cur.src} alt={cur.caption ?? ""} className="block h-auto max-h-[78svh] w-auto max-w-full object-contain [animation:book-open_.35s_ease-out_both]" />
        </div>
        {cur.caption && <figcaption className="mt-2 font-mono text-[11.5px] text-[#8d8aa6]">{cur.caption}</figcaption>}
      </figure>
    </div>
  );
}
