import { useId, useState, type ReactNode } from "react";

/** One short line visible; the full original text appears on "Read more". */
export function ReadMore({ short, children, className }: { short: ReactNode; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={className}>
      <div>{short}</div>
      {open ? <div id={id} className="mt-3 space-y-3">{children}</div> : null}
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={open ? id : undefined} className="mt-1 inline-flex min-h-11 items-center text-sm text-accent underline-offset-4 hover:underline">
        {open ? "Show less" : "Read more"}
      </button>
    </div>
  );
}
