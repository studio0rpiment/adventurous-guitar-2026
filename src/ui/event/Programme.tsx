import type { ProgrammeItem } from "@/config/sections";

/**
 * A concert's running order: each piece with its title, who it's billed
 * under, and the printed performer credits.
 *
 * An ordered list because the order IS the content — it's the sequence the
 * evening runs in. Credits are printed as sent rather than resolved to roster
 * chips: the line-up section below already does that, and a programme is a
 * document, not a navigation widget.
 */
export function Programme({ items }: { items: ProgrammeItem[] }) {
  return (
    <ol className="ags-programme">
      {items.map((it, i) => (
        <li key={`${it.title}-${it.by}-${i}`} className="ags-programme__item">
          <div className="ags-programme__head">
            <span className="ags-programme__title">{it.title}</span>
            <span className="ags-programme__by">{it.by}</span>
          </div>
          <ul className="ags-programme__credits">
            {it.credits.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
