import type { ReactNode } from "react";

export function Legal({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:py-24 [&_h2]:mt-10 [&_h2]:text-2xl [&_p]:mt-3 [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1">
      <p className="kicker">{kicker}</p>
      <h1 className="mt-3 text-4xl md:text-5xl">{title}</h1>
      <p className="mt-6 border-l-2 border-accent bg-card p-4 text-sm">Placeholders in [BRACKETS] must be completed before selling. This text is a template, not legal advice.</p>
      {children}
    </article>
  );
}
