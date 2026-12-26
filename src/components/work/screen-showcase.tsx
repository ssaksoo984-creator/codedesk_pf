"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import type { ImageShowcase, ShowcaseCard } from "@/lib/work-content";

type Item = { group: string; card: ShowcaseCard };

/**
 * A project's screens shown as they live, on a monitor. Tabs name each
 * screen; the screen scrolls with the app's sidebar held in place, so the
 * whole page reads like the real thing. Light and dark switch together.
 */
export function ScreenShowcase({ data }: { data: ImageShowcase }) {
  const items: Item[] = [{ group: "Overview", card: data.main }, ...data.groups.flatMap((g) => g.cards.map((card) => ({ group: g.label.en, card })))];
  const groups = Array.from(new Set(items.map((x) => x.group)));
  const [i, setI] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const desk = useRef<HTMLDivElement>(null);
  const [innerW, setInnerW] = useState(0);
  const cur = items[i];
  const caption = data.groups.find((g) => g.label.en === cur.group)?.caption.en;

  // a new screen starts at its top
  useEffect(() => {
    desk.current?.scrollTo({ top: 0 });
  }, [i]);

  // the fixed sidebar copy must match the scrolled image's width exactly
  useEffect(() => {
    const el = desk.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setInnerW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const hasThemes = items.some((x) => x.card.desktop && x.card.desktop.light !== x.card.desktop.dark);
  const deskSrc = cur.card.desktop?.[theme];

  return (
    <div>
      {/* tabs: which screen */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          {groups.map((g) => (
            <div key={g} className="no-scrollbar -mx-5 flex items-center gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              <span className="mr-1 w-[72px] shrink-0 font-mono text-[11px] uppercase tracking-wide text-[#8d8aa6]">{g}</span>
              {items.map((x, k) =>
                x.group !== g ? null : (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={k === i}
                    onClick={() => setI(k)}
                    className={clsx(
                      "h-9 shrink-0 whitespace-nowrap rounded-xl px-3.5 text-[13px] transition-colors",
                      k === i ? "bg-[#ecebf2] text-[#1c1b1a]" : "bg-white/[0.05] text-[#b9b7c8] ring-1 ring-white/10 hover:text-white"
                    )}
                  >
                    {x.card.title.en}
                  </button>
                )
              )}
            </div>
          ))}
        </div>
        {hasThemes && (
        <div role="group" aria-label="Theme" className="flex rounded-xl bg-white/[0.05] p-1 ring-1 ring-white/10">
          {(["light", "dark"] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={theme === t}
              onClick={() => setTheme(t)}
              className={clsx("h-8 rounded-lg px-3 font-mono text-[11.5px] capitalize", theme === t ? "bg-[#ecebf2] text-[#1c1b1a]" : "text-[#b9b7c8] hover:text-white")}
            >
              {t}
            </button>
          ))}
        </div>
        )}
      </div>

      {/* the stage: the desktop screen; the app's sidebar stays put while the page scrolls */}
      <div className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-b from-[#252422] to-[#171615] px-4 pb-6 pt-8 ring-1 ring-white/10 md:px-10 md:pb-10 md:pt-12">
        {deskSrc && (
          <figure className="mx-auto max-w-[980px]">
            <div className="rounded-[14px] bg-[#0c0c12] p-[1.2%] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/15">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-white">
                <div ref={desk} className="screen-scroll absolute inset-0 overflow-y-auto overscroll-contain">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img key={deskSrc} src={deskSrc} alt={`${cur.card.title.en} — desktop`} className="block w-full" />
                </div>
                {cur.card.fixedLeft && innerW > 0 && (
                  <div className="pointer-events-none absolute left-0 top-0 h-full overflow-hidden" style={{ width: (innerW * cur.card.fixedLeft) / 1920 }} aria-hidden>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={deskSrc} alt="" className="block max-w-none" style={{ width: innerW }} />
                  </div>
                )}
              </div>
            </div>
            <div className="mx-auto h-6 w-[14%] bg-gradient-to-b from-[#2a2935] to-[#1b1a24]" />
            <div className="mx-auto h-1.5 w-[30%] rounded-full bg-[#2a2935]" />
          </figure>
        )}
        <div className="mx-auto mt-6 flex max-w-[980px] flex-wrap items-center justify-between gap-2 font-mono text-[11.5px] text-[#8d8aa6]">
          <span>
            <b className="font-sans text-[14px] font-medium text-[#ecebf2]">{cur.card.title.en}</b>
            {caption && <span className="ml-2">— {caption}</span>}
          </span>
          <span>scroll inside the screen ↕</span>
        </div>
      </div>
    </div>
  );
}
