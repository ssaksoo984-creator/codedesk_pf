import clsx from "clsx";
import type { WorkProject } from "@/lib/work-content";

/**
 * A project's story sections, as written in its case data: lead line, body,
 * points, colours, films and (unless the project hides them) its screens.
 */
export function StoryBlocks({ project, showImages, skipVideo }: { project: WorkProject; showImages: boolean; skipVideo?: string }) {
  const blocks = (project.story ?? []).filter((b) => !b.pending);
  if (!blocks.length) return null;
  return (
    <section className="mt-24 md:mt-32">
      <h2 className="font-mono text-[12px] text-[#8d8aa6]">The work</h2>
      <div className="mt-6 grid gap-16 md:gap-20">
        {blocks.map((b, k) => {
          const imgs = showImages ? (b.images ?? []) : [];
          const video = b.video && b.video.src !== skipVideo ? b.video : undefined;
          if (!b.title && !b.body?.length && !b.items && !b.colors && !video && !b.flow && !imgs.length && !b.embed) return null;
          return (
            <article key={b.id} className="border-t border-white/10 pt-8">
              <p className="font-mono text-[11.5px] text-[#8d8aa6]">
                {String(k + 1).padStart(2, "0")} · {b.label.en}
              </p>
              {b.title && <h3 className="mt-2 max-w-[28ch] text-[26px] font-medium leading-[1.2] tracking-[-0.03em] md:text-[34px]">{b.title.en}</h3>}
              {b.body?.map((t, j) => (
                <p key={j} className="mt-4 max-w-[70ch] text-[16px] leading-[1.75] text-[#cfcdda]">
                  {t.en}
                </p>
              ))}

              {video && (
                <figure className="mt-8">
                  <video
                    src={video.src}
                    poster={video.poster}
                    controls
                    playsInline
                    muted
                    autoPlay
                    loop
                    preload="metadata"
                    className="block w-full rounded-2xl border border-white/10 bg-black"
                  />
                  {video.caption && <figcaption className="mt-2 font-mono text-[11.5px] text-[#8d8aa6]">{video.caption.en}</figcaption>}
                </figure>
              )}

              {b.items && (
                <ol className="mt-5 grid gap-2.5">
                  {b.items.map((it, j) => (
                    <li key={j} className="grid grid-cols-[28px_1fr] gap-2 text-[15px] leading-[1.6]">
                      <span className="font-mono text-[11.5px] leading-[1.6rem] text-[#8d8aa6]">{String(j + 1).padStart(2, "0")}</span>
                      <span>
                        <b className="font-medium">{it.label.en}</b>
                        {it.note && <span className="text-[#b9b7c8]"> — {it.note.en}</span>}
                      </span>
                    </li>
                  ))}
                </ol>
              )}

              {b.flow && (
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {(["before", "after"] as const).map((side) => (
                    <div key={side} className="rounded-xl border border-white/10 p-4">
                      <p className="font-mono text-[11px] uppercase tracking-wide text-[#8d8aa6]">{side}</p>
                      <p className="mt-2 text-[14.5px] leading-[1.7]">{b.flow![side].map((c) => c.en).join(" → ")}</p>
                    </div>
                  ))}
                </div>
              )}

              {b.colors && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {b.colors.map((c) => (
                    <div key={c.hex} className="w-[92px]">
                      <div className="h-12 rounded-lg ring-1 ring-white/10" style={{ background: c.hex }} />
                      <p className="mt-1 text-[12px]">{c.name.en}</p>
                      <p className="font-mono text-[10.5px] text-[#8d8aa6]">{c.hex}</p>
                    </div>
                  ))}
                </div>
              )}

              {b.embed && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white">
                  <iframe src={b.embed.srcEn ?? b.embed.src} title={b.embed.label.en} loading="lazy" className="block w-full" style={{ height: b.embed.height ?? 640 }} />
                </div>
              )}

              {imgs.length > 0 && (
                <div className={clsx("mt-6 grid gap-5", imgs.length > 1 && (b.columns === 3 ? "md:grid-cols-3" : b.columns === 4 ? "md:grid-cols-4" : b.columns === 1 ? "" : "md:grid-cols-2"))}>
                  {imgs.map((im) => (
                    <figure key={im.src}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={im.src}
                        alt={im.caption?.en ?? ""}
                        loading="lazy"
                        className={clsx("block w-full rounded-xl border border-white/10", im.fit === "contain" ? "object-contain p-4" : "object-cover")}
                        style={im.bg ? { background: im.bg } : undefined}
                      />
                      {im.caption && <figcaption className="mt-2 font-mono text-[11.5px] text-[#8d8aa6]">{im.caption.en}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
