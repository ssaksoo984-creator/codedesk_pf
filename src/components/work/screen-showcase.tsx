"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import type { ImageShowcase, ShowcaseCard } from "@/lib/work-content";

type Item = { group: string; card: ShowcaseCard };

/**
 * A project's screens shown as they live: a monitor with the phone beside
 * it. Tabs name each screen; both screens scroll, so the whole page can be
 * read in place. Light and dark themes switch together.
 */
export function ScreenShowcase({ data }: { data: ImageShowcase }) {
  const items: Item[] = [{ group: "Overview", card: data.main }, ...data.groups.flatMap((g) => g.cards.map((card) => ({ group: g.label.en, card })))];
  const groups = Array.from(new Set(items.map((x) => x.group)));
  const [i, setI] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const desk = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const cur = items[i];
  const caption = data.groups.find((g) => g.label.en === cur.group)?.caption.en;

  // a new screen starts at its top
  useEffect(() => {
    desk.current?.scrollTo({ top: 0 });
    phone.current?.scrollTo({ top: 0 });
  }, [i]);

  const deskSrc = cur.card.desktop?.[theme];
  const phoneSrc = cur.card.mobile?.[theme];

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
                      k === i ? "bg-[#ecebf2] text-[#0b0b10]" : "bg-white/[0.05] text-[#b9b7c8] ring-1 ring-white/10 hover:text-white"
                    )}
                  >
                    {x.card.title.en}
                  </button>
                )
              )}
            </div>
          ))}
        </div>
        <div role="group" aria-label="Theme" className="flex rounded-xl bg-white/[0.05] p-1 ring-1 ring-white/10">
          {(["light", "dark"] as const).map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={theme === t}
              onClick={() => setTheme(t)}
              className={clsx("h-8 rounded-lg px-3 font-mono text-[11.5px] capitalize", theme === t ? "bg-[#ecebf2] text-[#0b0b10]" : "text-[#b9b7c8] hover:text-white")}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* the stage */}
      <div className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-b from-[#1a1926] to-[#111019] px-4 pb-6 pt-8 ring-1 ring-white/10 md:px-10 md:pb-10 md:pt-12">
        <div className="relative mx-auto flex max-w-[980px] flex-col items-center gap-6 sm:flex-row sm:items-end md:gap-8">
          {/* monitor */}
          {deskSrc && (
            <figure className="w-full min-w-0 sm:flex-1">
              <div className="rounded-[14px] bg-[#0c0c12] p-[1.2%] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/15">
                <div ref={desk} className="screen-scroll relative aspect-[16/10] overflow-y-auto overscroll-contain rounded-[6px] bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img key={deskSrc} src={deskSrc} alt={`${cur.card.title.en} — desktop`} className="block w-full" />
                </div>
              </div>
              <div className="mx-auto h-6 w-[14%] bg-gradient-to-b from-[#2a2935] to-[#1b1a24]" />
              <div className="mx-auto h-1.5 w-[30%] rounded-full bg-[#2a2935]" />
            </figure>
          )}
          {/* phone */}
          {phoneSrc && (
            <figure className="w-[62%] shrink-0 sm:w-[26%] md:w-[21%]">
              <div className="rounded-[22px] bg-[#0c0c12] p-[5%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/15 md:rounded-[28px]">
                <div ref={phone} className="screen-scroll relative aspect-[9/19] overflow-y-auto overscroll-contain rounded-[14px] bg-white md:rounded-[18px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img key={phoneSrc} src={phoneSrc} alt={`${cur.card.title.en} — mobile`} className="block w-full" />
                </div>
              </div>
            </figure>
          )}
        </div>
        <div className="mx-auto mt-6 flex max-w-[980px] flex-wrap items-center justify-between gap-2 font-mono text-[11.5px] text-[#8d8aa6]">
          <span>
            <b className="font-sans text-[14px] font-medium text-[#ecebf2]">{cur.card.title.en}</b>
            {caption && <span className="ml-2">— {caption}</span>}
          </span>
          <span>scroll inside each screen ↕</span>
        </div>
      </div>
    </div>
  );
}
