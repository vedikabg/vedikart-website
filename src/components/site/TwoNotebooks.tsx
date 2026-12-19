import type { NotebookEntry } from "@/data/notebooks";

const clean = (s?: string) => (s && s.trim() ? s.trim() : undefined);

/** Easel and desk notes for one painting. Renders nothing when there is nothing to say. */
export function TwoNotebooks({ entry }: { entry?: NotebookEntry | undefined }) {
  const easel = clean(entry?.easel);
  const desk = clean(entry?.desk);
  const light = clean(entry?.light);
  if (!easel && !desk && !light) return null;
  const columns: [string, string][] = [
    ...(easel ? [["At the easel", easel] as [string, string]] : []),
    ...(desk ? [["At the desk", desk] as [string, string]] : []),
  ];
  return (
    <section aria-labelledby="two-notebooks" className="mx-auto max-w-[1200px] px-5 pb-16 md:px-8">
      <div className="mx-auto max-w-[1100px] border-t border-border pt-10">
        <h2 id="two-notebooks" className="text-2xl md:text-3xl">Two notebooks</h2>
        {columns.length ? (
          <div className={`mt-6 grid gap-8 md:gap-16 ${columns.length > 1 ? "md:grid-cols-2" : ""}`}>
            {columns.map(([label, note]) => (
              <div key={label}>
                <h3 className="kicker">{label}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{note}</p>
              </div>
            ))}
          </div>
        ) : null}
        {light ? <p className="mt-6 text-sm italic text-muted-foreground">{light}</p> : null}
      </div>
    </section>
  );
}
