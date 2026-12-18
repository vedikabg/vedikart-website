import { useEffect, useState } from "react";

/** Phone-only bar that keeps "Enquire" in reach; hides while the enquiry form is on screen. */
export function StickyEnquire({ label, targetId = "enquire" }: { label: string; targetId?: string }) {
  const [formVisible, setFormVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    const onScroll = () => setScrolled(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!target || typeof IntersectionObserver === "undefined") return () => window.removeEventListener("scroll", onScroll);
    const io = new IntersectionObserver(([e]) => setFormVisible(Boolean(e?.isIntersecting)), { threshold: 0.05 });
    io.observe(target);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [targetId]);

  const show = scrolled && !formVisible;
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-200 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <a
        href={`#${targetId}`}
        tabIndex={show ? 0 : -1}
        onClick={(event) => {
          event.preventDefault();
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          document.getElementById(targetId)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        }}
        className="flex min-h-12 w-full items-center justify-center bg-primary text-sm font-medium uppercase tracking-[0.14em] text-primary-foreground"
      >
        {label}
      </a>
    </div>
  );
}
