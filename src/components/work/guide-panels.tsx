import type { WorkProject } from "@/lib/work-content";

type Panel = NonNullable<WorkProject["designGuide"]>["panels"][number];
type Img = { src: string; caption?: string; mobile?: boolean };

/** The images a panel carries, in reading order; a lone phone shot is dropped. */
function panelImages(p: Panel): Img[] {
  const out: Img[] = [];
  const imgs = p.images ?? [];
  const phones = imgs.filter((im) => im.device === "mobile").length;
  for (const im of imgs) if (!im.video && (im.device !== "mobile" || phones > 1)) out.push({ src: im.src, caption: im.caption.en, mobile: im.device === "mobile" });
  if (p.responsive) out.push({ src: p.responsive.desktop.src, caption: p.responsive.desktop.caption.en });
  if (p.compare) out.push({ src: p.compare.left.src, caption: p.compare.left.caption.en }, { src: p.compare.right.src, caption: p.compare.right.caption.en });
  return out.filter((im, k, a) => a.findIndex((x) => x.src === im.src) === k);
}

function Items({ items, numbered }: { items: { label: { en: string }; note?: { en: string } }[]; numbered?: boolean }) {
  return (
    <ol className="mt-4 grid gap-2.5">
      {items.map((it, k) => (
        <li key={k} className="grid grid-cols-[28px_1fr] gap-2 text-[15px] leading-[1.6]">
          <span className="font-mono text-[11.5px] leading-[1.6rem] text-[#8d8aa6]">{numbered ? String(k + 1).padStart(2, "0") : "—"}</span>
          <span>
            <b className="font-medium">{it.label.en}</b>
            {it.note && <span className="text-[#b9b7c8]"> — {it.note.en}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * A project's design notes, as written in its case data: each panel's
 * intro, its points, how it was solved, and (where the page has no
 * showcase of its own) the screens that go with it.
 */
export function GuidePanels({ project, showImages }: { project: WorkProject; showImages: boolean }) {
  const panels = project.designGuide?.panels ?? [];
  if (!panels.length) return null;
  return (
    <section className="mt-24 md:mt-32">
      <h2 className="font-mono text-[12px] text-[#8d8aa6]">Design notes</h2>
      <div className="mt-6 grid gap-16 md:gap-20">
        {panels.map((p, k) => {
          const imgs = showImages ? panelImages(p) : [];
          return (
            <article key={p.id} className="border-t border-white/10 pt-8">
              <p className="font-mono text-[11.5px] text-[#8d8aa6]">{String(k + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-[24px] font-medium tracking-[-0.025em] md:text-[28px]">{p.label.en}</h3>
              {p.intro && <p className="mt-3 max-w-[70ch] text-[16px] leading-[1.75] text-[#cfcdda]">{p.intro.en}</p>}

              {p.steps && <Items items={p.steps} numbered />}
              {p.list && <Items items={p.list} numbered />}
              {p.causes && <Items items={p.causes} numbered />}
              {p.ranking && <Items items={p.ranking} numbered />}
              {p.tree && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                  {p.tree.map((n, j) => (
                    <div key={j} className="rounded-xl border border-white/10 p-4">
                      <p className="text-[15px] font-medium">{n.label.en}</p>
                      {n.children && <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#b9b7c8]">{n.children.map((c) => c.en).join(" · ")}</p>}
                    </div>
                  ))}
                </div>
              )}
              {p.percentBars && (
                <div className="mt-4 grid gap-2.5">
                  {p.percentBars.map((b, j) => (
                    <div key={j}>
                      <div className="flex justify-between text-[14px]">
                        <span>{b.label.en}</span>
                        <span className="font-mono text-[#8d8aa6]">{b.value}%</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-[#8b6cff]" style={{ width: `${b.value}%` }} />
                      </div>
                    </div>
                  ))}
                  {p.percentBarsSource && <p className="font-mono text-[11px] text-[#8d8aa6]">Source: {p.percentBarsSource.en}</p>}
                </div>
              )}
              {(p.compareCards || p.zones) && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[...(p.compareCards ?? []), ...(p.zones ?? [])].map((c, j) => (
                    <div key={j} className="rounded-xl border border-white/10 p-4">
                      <p className="text-[15px] font-medium">{c.label.en}</p>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#b9b7c8]">{c.note.en}</p>
                    </div>
                  ))}
                </div>
              )}
              {p.featureTable && (
                <dl className="mt-4 divide-y divide-white/10 rounded-xl border border-white/10">
                  {p.featureTable.map((r, j) => (
                    <div key={j} className="grid gap-1 p-4 sm:grid-cols-[220px_1fr] sm:gap-4">
                      <dt className="text-[15px] font-medium">{r.feature.en}</dt>
                      <dd className="text-[14px] leading-[1.6] text-[#b9b7c8]">{r.reason.en}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {p.colors && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {p.colors.map((c) => (
                    <div key={c.hex} className="w-[150px]">
                      <div className="h-14 rounded-xl ring-1 ring-white/10" style={{ background: c.hex }} />
                      <p className="mt-1.5 text-[13px] font-medium">{c.name.en}</p>
                      <p className="font-mono text-[11px] text-[#8d8aa6]">
                        {c.hex} · {c.role.en}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {imgs.length > 0 && (
                <div className={imgs.length > 1 ? "mt-6 grid gap-5 md:grid-cols-2" : "mt-6"}>
                  {imgs.map((im) => (
                    <figure key={im.src} className={im.mobile ? "mx-auto w-[60%] md:w-[46%]" : undefined}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={im.src} alt={im.caption ?? ""} loading="lazy" className="block max-h-[760px] w-full rounded-xl border border-white/10 bg-white/5 object-cover object-top" />
                      {im.caption && <figcaption className="mt-2 font-mono text-[11.5px] text-[#8d8aa6]">{im.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}

              {p.resolution && (
                <div className="mt-6 rounded-2xl border border-[#8b6cff]/30 bg-[#8b6cff]/[0.07] p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-[#b9a8ff]">How I solved it</p>
                  <p className="mt-2 text-[15.5px] leading-[1.7]">{p.resolution.en}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
