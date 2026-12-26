"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export type RevealBlock = { x: number; y: number; w: number; h: number; label?: string; fill?: boolean };
export type LayoutRevealData = { src: string; w: number; h: number; blocks: RevealBlock[] };

const STEPS = [
  { k: "01", t: "Layout", d: "The grid and the order: header and GNB, the main visual, the info bar, then exhibitions, notices and education." },
  { k: "02", t: "Design", d: "The museum's identity poured into that frame — the exhibition visual, colour and type." },
  { k: "03", t: "Live", d: "Built as a working demo, so interactions could be checked in the browser rather than on a still." },
];

/**
 * A page shown as it was made: the layout is drawn as wireframe blocks,
 * then the finished design fills in from the top. Loops while in view.
 */
export function LayoutReveal({ data }: { data: LayoutRevealData }) {
  const box = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let ts: ReturnType<typeof setTimeout>[] = [];
    const clear = () => {
      ts.forEach(clearTimeout);
      ts = [];
    };
    const cycle = () => {
      setRun((r) => r + 1);
      setStep(0);
      ts.push(setTimeout(() => setStep(1), 3200));
      ts.push(setTimeout(() => setStep(2), 7000));
      ts.push(setTimeout(cycle, 11000));
    };
    const io = new IntersectionObserver(
      ([e]) => {
        clear();
        if (e.isIntersecting) cycle();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);

  return (
    <div ref={box} className="grid gap-8 md:grid-cols-[1fr_minmax(0,460px)] md:gap-12">
      {/* the steps, following along */}
      <ol className="flex flex-col gap-3 md:sticky md:top-10 md:self-start">
        {STEPS.map((s, k) => (
          <li
            key={s.k}
            className={clsx(
              "rounded-2xl border p-5 transition-colors duration-500",
              k === step ? "border-white/30 bg-white/[0.06]" : "border-white/10 bg-transparent"
            )}
          >
            <p className={clsx("font-mono text-[11px]", k === step ? "text-[#8b6cff]" : "text-[#8d8aa6]")}>{s.k}</p>
            <p className="mt-1 text-[18px] font-medium tracking-[-0.02em]">{s.t}</p>
            <p className="mt-1.5 text-[14px] leading-[1.6] text-[#b9b7c8]">{s.d}</p>
          </li>
        ))}
      </ol>

      {/* the page */}
      <figure className="overflow-hidden rounded-2xl bg-[#0c0c12] p-[1.5%] ring-1 ring-white/15">
        <div className="mb-[1.5%] flex items-center gap-1.5 px-1">
          <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <i className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
        <div key={run} className="lr-stage relative overflow-hidden rounded-md bg-[#f4f4f6]" style={{ aspectRatio: `${data.w} / ${data.h}` }}>
          {/* wireframe */}
          <svg viewBox={`0 0 ${data.w} ${data.h}`} className="absolute inset-0 h-full w-full" aria-hidden>
            {data.blocks.map((b, k) => (
              <g key={k} className="lr-block" style={{ animationDelay: `${0.12 * k}s` }}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="10" fill={b.fill ? "#e3e3ea" : "none"} stroke="#9a98ad" strokeWidth="4" pathLength={1} strokeDasharray="1" />
                {b.label && (
                  <text x={b.x + 24} y={b.y + 56} fill="#7d7b90" fontSize="40" fontFamily="ui-monospace, monospace">
                    {b.label}
                  </text>
                )}
              </g>
            ))}
          </svg>
          {/* the design, filling in */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={data.src} alt="The finished main page" className="lr-design absolute inset-0 h-full w-full" />
          <div className="lr-scan pointer-events-none absolute inset-x-0 h-[3px] bg-[#8b6cff] shadow-[0_0_24px_6px_rgba(139,108,255,0.6)]" />
        </div>
      </figure>
    </div>
  );
}
