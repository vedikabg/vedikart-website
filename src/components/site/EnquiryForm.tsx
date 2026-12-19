import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitEnquiry } from "@/lib/enquiries";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { site } from "@/data/site";

export function Field({ id, label, children, hint }: { id: string; label: string; children: ReactNode; hint?: string }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium">{label}</Label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export const selectClass =
  "flex h-11 w-full rounded-md border border-input bg-card px-3 py-2 text-base md:text-sm focus-visible:outline-2 focus-visible:outline-ring";

/**
 * Shared enquiry form. `extra` renders type-specific fields; any input named `d_<key>` is stored in details.
 */
export function EnquiryForm({
  type,
  artwork,
  option,
  submitLabel = "Send",
  messageLabel = "Message",
  defaultMessage,
  extra,
  withUpload,
  onDone,
}: {
  type: EnquiryInput["type"];
  artwork?: string;
  option?: string;
  submitLabel?: string;
  messageLabel?: string;
  defaultMessage?: string;
  extra?: ReactNode;
  withUpload?: boolean;
  onDone?: () => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "sent" || !doneRef.current) return;
    doneRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
    doneRef.current.focus({ preventScroll: true });
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setError(null);
    const fd = new FormData(e.currentTarget);
    const details: Record<string, string> = {};
    for (const [k, v] of fd.entries()) {
      if (k.startsWith("d_") && typeof v === "string" && v.trim()) details[k.slice(2)] = v.trim();
    }
    const input: EnquiryInput = {
      type,
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("hp_field") ?? ""),
      details,
    };
    const opt = fd.get("option");
    if (typeof opt === "string" && opt) input.option = opt;
    else if (option) input.option = option;
    if (artwork) input.artwork = artwork;
    const parsed = enquirySchema.safeParse(input);
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Please check the form.");
    setStatus("sending");
    try {
      await submitEnquiry(input);
      setStatus("sent");
      onDone?.();
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="border border-accent/40 bg-card p-8 text-center outline-none">
        <p className="font-display text-2xl">Thank you, your message has arrived.</p>
        <p className="mt-3 text-muted-foreground">I reply within {site.replyWindow}, by email.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${type}-name`} label="Name">
          <Input id={`${type}-name`} name="name" required maxLength={100} autoComplete="name" className="bg-card" />
        </Field>
        <Field id={`${type}-email`} label="Email">
          <Input id={`${type}-email`} name="email" type="email" required maxLength={255} autoComplete="email" className="bg-card" />
        </Field>
      </div>
      {extra}
      {withUpload ? (
        <p className="text-sm text-muted-foreground">Have a reference photo? Mention it here and send it when I reply by email.</p>
      ) : null}
      <Field id={`${type}-message`} label={messageLabel}>
        <Textarea id={`${type}-message`} name="message" rows={5} maxLength={3000} defaultValue={defaultMessage} className="bg-card" />
      </Field>
      <div hidden>
        <label>Leave empty<input name="hp_field" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
      <div className="space-y-2">
        <Button type="submit" size="lg" disabled={status === "sending"} aria-describedby={`${type}-submit-note`} className="h-12 rounded-none px-8">
          {status === "sending" ? "Sending…" : submitLabel}
        </Button>
        {/* The first send can be slow (the form service wakes up), so say so while it works. */}
        <p id={`${type}-submit-note`} aria-live="polite" className="text-xs text-muted-foreground">
          {status === "sending" ? site.sendingNote : site.noObligation}
        </p>
      </div>
    </form>
  );
}
