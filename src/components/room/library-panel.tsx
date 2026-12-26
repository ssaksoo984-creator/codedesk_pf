"use client";

import { useState } from "react";
import clsx from "clsx";
import { Sheet } from "./sheet";

/** Bookshelf → a reading room of the documents behind the work: the specs,
 * guides and prototypes handed to engineering, each one openable. */
type Doc = {
  id: string;
  project: string;
  title: string;
  kind: string;
  lang: string;
  color: string;
  ink: string;
  height: number;
  href: string;
  note: string;
  inside: string[];
};

const DOCS: Doc[] = [
  {
    id: "tale-plan",
    project: "Tale Studio",
    title: "Renewal plan & prototype",
    kind: "Spec · prototype",
    lang: "KO",
    color: "#F2A33A",
    ink: "#1d1405",
    height: 96,
    href: "/proto/tale-studio/",
    note: "One file handed to engineering: the flow chart, the clickable prototype and the change spec point at each other by screen ID.",
    inside: ["User flow per stage: happy path, branches, errors, rollback", "Clickable prototype of every screen", "Before → after change spec by screen ID"],
  },
  {
    id: "lumi",
    project: "Tale Studio",
    title: "Lumi persona developer guide",
    kind: "Developer guide",
    lang: "KO",
    color: "#E8606F",
    ink: "#2a0a10",
    height: 86,
    href: "/proto/lumi-guide/",
    note: "How the AI character ships: one web component, eight personas and six states, with a live picker that writes the code.",
    inside: ["Live preview: 8 personas × 6 states", "Install, tag, state API, React wrapper", "Stage-to-stage loading scenes, chat colours, performance notes"],
  },
  {
    id: "nail",
    project: "NAIL",
    title: "AI search chatbot prototype",
    kind: "Prototype",
    lang: "EN",
    color: "#3E9BE0",
    ink: "#05182a",
    height: 78,
    href: "/proto/nail-search/en/",
    note: "The National Assembly AI Library's semantic search, built as a working prototype: ask in plain words, get sourced answers.",
    inside: ["Question box with suggested questions", "Answers with sources and follow-up questions", "Guides to asking better and widening results"],
  },
];

export function LibraryPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [id, setId] = useState(DOCS[0].id);
  const d = DOCS.find((x) => x.id === id)!;
  return (
    <Sheet open={open} onClose={onClose} label="Library — the documents behind the work" wide>
      <div className="grid gap-6 p-5 md:grid-cols-[minmax(0,300px)_1fr] md:p-6">
        {/* the shelf */}
        <div>
          <div role="tablist" aria-label="Documents" className="relative flex h-[200px] items-end gap-2 rounded-2xl bg-gradient-to-b from-white/[0.02] to-white/[0.06] px-4 pt-4 md:h-[300px]">
            {DOCS.map((x) => (
              <button
                key={x.id}
                type="button"
                role="tab"
                aria-selected={x.id === id}
                onClick={() => setId(x.id)}
                className={clsx(
                  "relative flex w-[54px] flex-col items-center justify-between rounded-t-md rounded-b-sm px-1 py-3 shadow-[inset_-6px_0_10px_rgba(0,0,0,0.18),inset_2px_0_0_rgba(255,255,255,0.25)] transition-[transform,box-shadow] duration-500 md:w-[62px]",
                  x.id === id ? "-translate-y-4 shadow-[0_18px_30px_-12px_var(--c),inset_-6px_0_10px_rgba(0,0,0,0.18)]" : "hover:-translate-y-1.5"
                )}
                style={{ background: x.color, color: x.ink, height: `${x.height}%`, ["--c" as string]: x.color }}
              >
                <span className="font-mono text-[9px] font-medium uppercase tracking-wide opacity-70">{x.lang}</span>
                <span className="text-[12.5px] font-semibold leading-tight tracking-[-0.01em] [writing-mode:vertical-rl] rotate-180">{x.title}</span>
                <span className="h-1 w-6 rounded-full bg-black/25" />
              </button>
            ))}
            {/* a couple of quiet volumes so the shelf reads as a shelf */}
            <span className="h-[62%] w-[22px] rounded-t-sm bg-white/[0.07]" aria-hidden />
            <span className="h-[54%] w-[16px] rounded-t-sm bg-white/[0.05]" aria-hidden />
            <span className="absolute inset-x-0 bottom-0 h-2 rounded-b-2xl bg-white/15" aria-hidden />
          </div>
          <p className="mt-3 font-mono text-[11px] text-muted">{DOCS.length} documents · pick a spine</p>
        </div>

        {/* the open book */}
        <div key={d.id} className="min-w-0 [animation:book-open_.45s_cubic-bezier(.2,.8,.2,1)_both]">
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-muted">
            <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
            {d.project} · {d.kind} · {d.lang}
          </p>
          <h3 className="mt-2 text-[22px] font-medium leading-tight tracking-[-0.02em]">{d.title}</h3>
          <p className="mt-2 max-w-[60ch] text-[14.5px] leading-[1.65] text-muted">{d.note}</p>
          <ul className="mt-4 space-y-1.5 text-[14px]">
            {d.inside.map((t) => (
              <li key={t} className="flex gap-2">
                <span style={{ color: d.color }}>—</span>
                {t}
              </li>
            ))}
          </ul>
          <a
            href={d.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl px-4 text-[14px] font-medium"
            style={{ background: d.color, color: d.ink }}
          >
            Open the document ↗
          </a>
          {/* a live peek on larger screens */}
          <div className="mt-5 hidden overflow-hidden rounded-xl border border-line bg-white md:block">
            <iframe src={d.href} title={`${d.title} — preview`} loading="lazy" className="block h-[300px] w-full" />
          </div>
        </div>
      </div>
    </Sheet>
  );
}
