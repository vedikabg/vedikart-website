import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

/** Originals · Prints switch shown atop /work and /prints. */
export function ShopToggle({ active }: { active: "originals" | "prints" }) {
  const c = (on: boolean) => cn("inline-flex min-h-11 items-center px-5 text-sm transition-colors", on ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground");
  return (
    <nav aria-label="Originals or prints" className="mb-8 flex justify-center">
      <div className="inline-flex border border-foreground">
        <Link to="/work" className={c(active === "originals")} aria-current={active === "originals" ? "page" : undefined}>Originals</Link>
        <Link to="/prints" className={c(active === "prints")} aria-current={active === "prints" ? "page" : undefined}>Prints</Link>
      </div>
    </nav>
  );
}
